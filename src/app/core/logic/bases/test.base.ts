import { Injectable } from '@angular/core';

@Injectable()
export abstract class TestBase {
  abstract getTestData(): any;
  abstract saveTestData(data: any): Promise<void>;
  abstract deleteTestData(id: string): Promise<void>;
  abstract updateTestData(id: string, data: any): Promise<void>;
}
