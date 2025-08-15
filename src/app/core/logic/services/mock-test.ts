import { Injectable } from '@angular/core';
import { TestBase } from '../bases/test.base';

@Injectable({
  providedIn: 'root',
})
export class MockTestService extends TestBase {
  private testData: any[] = [
    { id: '1', name: 'Mock Data 1' },
    { id: '2', name: 'Mock Data 2' },
    { id: '3', name: 'Mock Data 3' },
  ];

  getTestData(): Promise<any> {
    return Promise.resolve(this.testData);
  }

  saveTestData(data: any): Promise<void> {
    this.testData.push(data);
    return Promise.resolve();
  }

  deleteTestData(id: string): Promise<void> {
    this.testData = this.testData.filter((item) => item.id !== id);
    return Promise.resolve();
  }

  updateTestData(id: string, data: any): Promise<void> {
    const index = this.testData.findIndex((item) => item.id === id);
    if (index !== -1) {
      this.testData[index] = { ...this.testData[index], ...data };
    }
    return Promise.resolve();
  }
}
