// utils/utils.ts
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import * as csvParser from 'csv-parser';

/**
 * Comprehensive Utility Class for Test Automation
 */
export class Utils {
  /* ------------------ Date & Time Utilities ------------------ */

  static getCurrentDate(format = 'YYYY-MM-DD'): string {
    const date = new Date();
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');

    switch (format) {
      case 'DD/MM/YYYY': return `${dd}/${mm}/${yyyy}`;
      case 'MM-DD-YYYY': return `${mm}-${dd}-${yyyy}`;
      default: return `${yyyy}-${mm}-${dd}`;
    }
  }

  static getCurrentTime(): string {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
  }

  static addDays(days: number, baseDate: Date = new Date()): Date {
    const result = new Date(baseDate);
    result.setDate(result.getDate() + days);
    return result;
  }

  static getDateAfterDays(days: number, format = 'YYYY-MM-DD'): string {
    return this.formatDate(this.addDays(days), format);
  }

  static formatDate(date: Date, format = 'YYYY-MM-DD'): string {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');

    switch (format) {
      case 'DD/MM/YYYY': return `${dd}/${mm}/${yyyy}`;
      case 'MM-DD-YYYY': return `${mm}-${dd}-${yyyy}`;
      default: return `${yyyy}-${mm}-${dd}`;
    }
  }

  static randomDate(start: Date, end: Date, format = 'YYYY-MM-DD'): string {
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return this.formatDate(date, format);
  }

  /* ------------------ Random Generators ------------------ */

  static randomString(length = 8): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    return Array.from({ length }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
  }

  static randomAlphaNumeric(length = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from({ length }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
  }

  static randomNumberString(length = 6): string {
    const nums = '0123456789';
    return Array.from({ length }, () => nums.charAt(Math.floor(Math.random() * nums.length))).join('');
  }

  static randomBoolean(): boolean {
    return Math.random() < 0.5;
  }

  static randomEmail(): string {
    return `user${Date.now()}@test.com`;
  }

  static randomPhoneNumber(countryCode = '+91', length = 10): string {
    let num = '';
    for (let i = 0; i < length; i++) num += Math.floor(Math.random() * 10);
    return `${countryCode} ${num}`;
  }

  static generateUUID(): string {
    return crypto.randomUUID();
  }

  static randomPassword(length = 12, options?: { upper?: boolean, lower?: boolean, number?: boolean, symbol?: boolean }): string {
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+[]{}<>?';
    let chars = '';
    options = options || { upper: true, lower: true, number: true, symbol: true };
    if (options.upper) chars += upper;
    if (options.lower) chars += lower;
    if (options.number) chars += numbers;
    if (options.symbol) chars += symbols;
    return Array.from({ length }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
  }

  static randomInRange(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /* ------------------ String Utilities ------------------ */

  static capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  static slugify(text: string): string {
    return text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
  }

  static replacePlaceholders(template: string, values: Record<string, string>): string {
    return template.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key] || '');
  }

  /* ------------------ Array Utilities ------------------ */

  static pickRandom<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  static pickMultiple<T>(arr: T[], count: number): T[] {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }

  static shuffleArray<T>(arr: T[]): T[] {
    return arr.sort(() => 0.5 - Math.random());
  }

  /* ------------------ Number Utilities ------------------ */

  static round(value: number, decimals = 2): number {
    return Number(Math.round(Number(value + 'e' + decimals)) + 'e-' + decimals);
  }

  /* ------------------ File / OS Utilities ------------------ */

  static fileExists(filePath: string): boolean {
    return fs.existsSync(filePath);
  }

  static readJSON(filePath: string): any {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  }

  static writeJSON(filePath: string, data: any): void {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  }

  static deleteFile(filePath: string): void {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }

  static createDirIfNotExists(dirPath: string): void {
    if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });
  }


  static getFileStats(filePath: string): fs.Stats | null {
    return fs.existsSync(filePath) ? fs.statSync(filePath) : null;
  }

  /* ------------------ Color Utilities ------------------ */

  static randomHexColor(): string {
    return `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')}`;
  }

  static randomRGBColor(): string {
    return `rgb(${this.randomInRange(0, 255)},${this.randomInRange(0, 255)},${this.randomInRange(0, 255)})`;
  }

  /* ------------------ Validation Helpers ------------------ */

  static isValidEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  static isValidURL(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  static isNumber(value: any): boolean {
    return !isNaN(Number(value));
  }

  /* ------------------ Misc / Advanced Utilities ------------------ */

  static sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  static deepClone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
  }

  static hashSHA256(data: string): string {
    return crypto.createHash('sha256').update(data).digest('hex');
  }

  static timestamp(): string {
    return `${Date.now()}`;
  }
}
