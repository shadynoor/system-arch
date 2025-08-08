import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TestBase } from './core/logic/bases/test.base';
import { postsStore } from './core/store/store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  // providers: [postsStore],
})
export class App {
  protected readonly title = signal('angular-structure');
  protected readonly postsStore = inject(postsStore);
  public testService = inject(TestBase);

  constructor() {
    // this.testService.saveTestData({ id: '1', name: 'Initial Data' });
    // Initialization logic can go here
    // this.testService
    //   .getTestData()
    //   .then((data: any) => {
    //     console.log(data);
    //     this.postsStore.addPosts(data);
    //     this.postsStore.setLoading(false);
    //   })
    //   .catch((error: any) => {
    //     console.error('Error fetching test data:', error);
    //   });
  }

  addPost(title: string, index: number) {
    this.postsStore.addPost({ id: index++, title });
  }
  removePost(index: number) {
    this.postsStore.removePost(index);
  }
}
