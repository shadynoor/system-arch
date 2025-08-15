import { inject, Injectable } from '@angular/core';
import { TestBase } from '../bases/test.base';
import { HttpClient, httpResource } from '@angular/common/http';

@Injectable()
export class TestService extends TestBase {
  private testData: any[] = [];
  private httpClient = inject(HttpClient);

  override getTestData() {
    return this.httpClient.get<any[]>(
      'https://api.escuelajs.co/api/v1/products?offset=0&limit=10'
    );
  }

  override saveTestData(data: any): Promise<void> {
    this.testData.push(data);
    return Promise.resolve();
  }

  override deleteTestData(id: string): Promise<void> {
    this.testData = this.testData.filter((item) => item.id !== id);
    return Promise.resolve();
  }

  override updateTestData(id: string, data: any): Promise<void> {
    const index = this.testData.findIndex((item) => item.id === id);
    if (index !== -1) {
      this.testData[index] = data;
    }
    return Promise.resolve();
  }
}
