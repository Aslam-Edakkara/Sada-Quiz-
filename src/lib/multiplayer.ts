// Multiplayer quiz room management
// Uses localStorage for same-network communication via BroadcastChannel API

const CHANNEL_NAME = 'sada_quiz_multiplayer';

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

export class MultiplayerManager {
  private channel: BroadcastChannel | null = null;
  private roomId: string = '';
  private playerId: string = '';
  private listeners: Map<string, Function[]> = new Map();

  constructor() {
    if (typeof window !== 'undefined') {
      this.channel = new BroadcastChannel(CHANNEL_NAME);
      this.channel.onmessage = (event) => {
        this.handleMessage(event.data);
      };
    }
  }

  private handleMessage(data: any) {
    if (data.roomId !== this.roomId) return;
    
    const callbacks = this.listeners.get(data.type) || [];
    callbacks.forEach(cb => cb(data.payload));
  }

  on(event: string, callback: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  off(event: string, callback: Function) {
    const callbacks = this.listeners.get(event) || [];
    this.listeners.set(event, callbacks.filter(cb => cb !== callback));
  }

  emit(type: string, payload: any) {
    if (this.channel) {
      this.channel.postMessage({ type, payload, roomId: this.roomId });
    }
  }

  // Host functions
  createRoom(hostId: string): string {
    this.roomId = `room_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.playerId = hostId;
    
    const initialState: RoomState = {
      roomId: this.roomId,
      hostId,
      players: [{
        id: hostId,
        nickname: 'Host',
        score: 0,
        currentAnswer: null,
        hasAnswered: false
      }],
      currentQuestion: 0,
      totalQuestions: 15,
      questionActive: false,
      timerSeconds: 30,
      gameStarted: false,
      gameFinished: false
    };

    localStorage.setItem(`room_${this.roomId}`, JSON.stringify(initialState));
    this.emit('room_created', initialState);
    return this.roomId;
  }

  joinRoom(roomId: string, playerId: string, nickname: string): RoomState | null {
    try {
      const roomData = localStorage.getItem(`room_${roomId}`);
      if (!roomData) return null;

      const room: RoomState = JSON.parse(roomData);
      
      // Check if room is full (max 4 players)
      if (room.players.length >= 4) {
        return null;
      }

      // Check if player already exists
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
      localStorage.setItem(`room_${roomId}`, JSON.stringify(room));
      
      this.roomId = roomId;
      this.playerId = playerId;
      
      this.emit('player_joined', { player: newPlayer, room });
      return room;
    } catch (e) {
      console.error('Error joining room:', e);
      return null;
    }
  }

  getRoomState(): RoomState | null {
    try {
      const roomData = localStorage.getItem(`room_${this.roomId}`);
      return roomData ? JSON.parse(roomData) : null;
    } catch {
      return null;
    }
  }

  updateRoomState(updates: Partial<RoomState>) {
    const room = this.getRoomState();
    if (!room) return;

    const updatedRoom = { ...room, ...updates };
    localStorage.setItem(`room_${this.roomId}`, JSON.stringify(updatedRoom));
    this.emit('room_updated', updatedRoom);
  }

  submitAnswer(playerId: string, answer: number) {
    const room = this.getRoomState();
    if (!room) return;

    const players = room.players.map(p => 
      p.id === playerId ? { ...p, currentAnswer: answer, hasAnswered: true } : p
    );

    this.updateRoomState({ players });
    this.emit('answer_submitted', { playerId, answer });
  }

  startGame() {
    this.updateRoomState({ 
      gameStarted: true, 
      currentQuestion: 0,
      questionActive: true,
      timerSeconds: 30
    });
  }

  nextQuestion() {
    const room = this.getRoomState();
    if (!room) return;

    const nextQ = room.currentQuestion + 1;
    const isFinished = nextQ >= room.totalQuestions;

    // Reset player answers for new question
    const players = room.players.map(p => ({
      ...p,
      currentAnswer: null,
      hasAnswered: false
    }));

    this.updateRoomState({
      currentQuestion: nextQ,
      questionActive: !isFinished,
      timerSeconds: 30,
      players,
      gameFinished: isFinished
    });
  }

  calculateScores(correctAnswer: number) {
    const room = this.getRoomState();
    if (!room) return;

    const players = room.players.map(p => {
      const isCorrect = p.currentAnswer === correctAnswer;
      return {
        ...p,
        score: isCorrect ? p.score + 1 : p.score
      };
    });

    this.updateRoomState({ players });
  }

  getQRCodeURL(): string {
    const baseUrl = window.location.origin;
    return `${baseUrl}/multiplayer/join?room=${this.roomId}`;
  }

  disconnect() {
    if (this.channel) {
      this.channel.close();
      this.channel = null;
    }
  }

  getRoomId(): string {
    return this.roomId;
  }

  getPlayerId(): string {
    return this.playerId;
  }
}

export const multiplayer = new MultiplayerManager();
