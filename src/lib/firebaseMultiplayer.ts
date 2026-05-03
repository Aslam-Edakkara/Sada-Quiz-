// Firebase Realtime Database multiplayer manager
import { db } from './firebase';
import { ref, set, update, onValue, get, remove } from 'firebase/database';

export type Player = {
  id: string;
  nickname: string;
  score: number;
  currentAnswer: number | null;
  hasAnswered: boolean;
};

export type RoomState = {
  roomId: string;
  hostId: string;
  players: Player[];
  currentQuestion: number;
  totalQuestions: number;
  questionActive: boolean;
  timerSeconds: number;
  gameStarted: boolean;
  gameFinished: boolean;
};

export class FirebaseMultiplayer {
  private roomId: string = '';
  private playerId: string = '';
  private listeners: Map<string, Function> = new Map();

  // Create new room
  async createRoom(hostId: string): Promise<string> {
    this.roomId = `room_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.playerId = hostId;

    const roomData: RoomState = {
      roomId: this.roomId,
      hostId,
      players: [], // Host is NOT a player, just controller
      currentQuestion: 0,
      totalQuestions: 15,
      questionActive: false,
      timerSeconds: 30,
      gameStarted: false,
      gameFinished: false
    };

    await set(ref(db, `rooms/${this.roomId}`), roomData);
    return this.roomId;
  }

  // Join existing room
  async joinRoom(roomId: string, playerId: string, nickname: string): Promise<RoomState | null> {
    try {
      const roomRef = ref(db, `rooms/${roomId}`);
      const snapshot = await get(roomRef);
      
      if (!snapshot.exists()) {
        return null;
      }

      const room = snapshot.val() as RoomState;

      // Check if room is full (max 4 players)
      if (room.players.length >= 4) {
        return null;
      }

      // Check if player already in room
      if (room.players.find(p => p.id === playerId)) {
        return room;
      }

      // Add new player
      const newPlayer: Player = {
        id: playerId,
        nickname,
        score: 0,
        currentAnswer: null,
        hasAnswered: false
      };

      room.players.push(newPlayer);
      await update(ref(db, `rooms/${roomId}`), { players: room.players });

      return room;
    } catch (error) {
      console.error('Error joining room:', error);
      return null;
    }
  }

  // Listen to room changes
  listenToRoom(callback: (room: RoomState) => void) {
    if (!this.roomId) return;

    const roomRef = ref(db, `rooms/${this.roomId}`);
    
    const unsubscribe = onValue(roomRef, (snapshot: any) => {
      if (snapshot.exists()) {
        callback(snapshot.val() as RoomState);
      }
    });

    this.listeners.set('room', unsubscribe);
  }

  // Stop listening
  stopListening() {
    this.listeners.forEach((unsubscribe) => {
      unsubscribe();
    });
    this.listeners.clear();
  }

  // Update room state
  async updateRoom(updates: Partial<RoomState>) {
    if (!this.roomId) return;
    await update(ref(db, `rooms/${this.roomId}`), updates);
  }

  // Submit answer
  async submitAnswer(playerId: string, answer: number) {
    if (!this.roomId) return;
    
    const roomRef = ref(db, `rooms/${this.roomId}`);
    const snapshot = await get(roomRef);
    
    if (!snapshot.exists()) return;

    const room = snapshot.val() as RoomState;
    const players = room.players.map(p =>
      p.id === playerId ? { ...p, currentAnswer: answer, hasAnswered: true } : p
    );

    await update(roomRef, { players });
  }

  // Start game
  async startGame() {
    await this.updateRoom({
      gameStarted: true,
      currentQuestion: 0,
      questionActive: true,
      timerSeconds: 30
    });
  }

  // Next question
  async nextQuestion() {
    if (!this.roomId) return;

    const roomRef = ref(db, `rooms/${this.roomId}`);
    const snapshot = await get(roomRef);

    if (!snapshot.exists()) return;

    const room = snapshot.val() as RoomState;
    const nextQ = room.currentQuestion + 1;
    const isFinished = nextQ >= room.totalQuestions;

    const players = room.players.map(p => ({
      ...p,
      currentAnswer: null,
      hasAnswered: false
    }));

    await update(roomRef, {
      currentQuestion: nextQ,
      questionActive: !isFinished,
      timerSeconds: 30,
      players,
      gameFinished: isFinished
    });
  }

  // Calculate scores
  async calculateScores(correctAnswer: number) {
    if (!this.roomId) return;

    const roomRef = ref(db, `rooms/${this.roomId}`);
    const snapshot = await get(roomRef);

    if (!snapshot.exists()) return;

    const room = snapshot.val() as RoomState;
    const players = room.players.map(p => {
      const isCorrect = p.currentAnswer === correctAnswer;
      return {
        ...p,
        score: isCorrect ? p.score + 1 : p.score
      };
    });

    await update(roomRef, { players });
  }

  // Get room ID
  getRoomId(): string {
    return this.roomId;
  }

  // Get player ID
  getPlayerId(): string {
    return this.playerId;
  }

  // Cleanup room when game ends
  async cleanupRoom() {
    if (this.roomId) {
      await remove(ref(db, `rooms/${this.roomId}`));
    }
    this.stopListening();
  }
}

export const firebaseMultiplayer = new FirebaseMultiplayer();
