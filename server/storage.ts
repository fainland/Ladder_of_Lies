import type { Claim, Figure, Ladder, InsertClaim, InsertFigure, InsertLadder } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getClaims(): Promise<Claim[]>;
  getFigures(): Promise<Figure[]>;
  getLadders(): Promise<Ladder[]>;
  getClaim(id: string): Promise<Claim | undefined>;
  getFigure(id: string): Promise<Figure | undefined>;
  getLadder(id: string): Promise<Ladder | undefined>;
  createClaim(claim: InsertClaim): Promise<Claim>;
  createFigure(figure: InsertFigure): Promise<Figure>;
  createLadder(ladder: InsertLadder): Promise<Ladder>;
}

export class MemStorage implements IStorage {
  private claims: Map<string, Claim>;
  private figures: Map<string, Figure>;
  private ladders: Map<string, Ladder>;

  constructor() {
    this.claims = new Map();
    this.figures = new Map();
    this.ladders = new Map();
  }

  async getClaims(): Promise<Claim[]> {
    return Array.from(this.claims.values());
  }

  async getFigures(): Promise<Figure[]> {
    return Array.from(this.figures.values());
  }

  async getLadders(): Promise<Ladder[]> {
    return Array.from(this.ladders.values());
  }

  async getClaim(id: string): Promise<Claim | undefined> {
    return this.claims.get(id);
  }

  async getFigure(id: string): Promise<Figure | undefined> {
    return this.figures.get(id);
  }

  async getLadder(id: string): Promise<Ladder | undefined> {
    return this.ladders.get(id);
  }

  async createClaim(insertClaim: InsertClaim): Promise<Claim> {
    const id = randomUUID();
    const claim: Claim = { ...insertClaim, id, createdAt: new Date() };
    this.claims.set(id, claim);
    return claim;
  }

  async createFigure(insertFigure: InsertFigure): Promise<Figure> {
    const id = randomUUID();
    const figure: Figure = { ...insertFigure, id, createdAt: new Date() };
    this.figures.set(id, figure);
    return figure;
  }

  async createLadder(insertLadder: InsertLadder): Promise<Ladder> {
    const id = randomUUID();
    const ladder: Ladder = { ...insertLadder, id, createdAt: new Date() };
    this.ladders.set(id, ladder);
    return ladder;
  }
}

export const storage = new MemStorage();
