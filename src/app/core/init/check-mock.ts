import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CheckMockService {
  private isMock: boolean;

  constructor() {
    // Logic to determine if the application is running in mock mode
    this.isMock = this.checkIfMock();
  }

  private checkIfMock(): boolean {
    // This could be based on environment variables, configuration files, etc.
    return false; // For demonstration purposes, we assume it's always mock
  }

  public isRunningInMockMode(): boolean {
    return this.isMock;
  }
}
