import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap } from 'rxjs';
import { TestBase } from '../logic/bases/test.base';

type PostsState = {
  posts: any[];
  isLoading: boolean;
  error: string | null;
  globalLoading?: boolean;
};

const initialState: PostsState = {
  posts: [],
  isLoading: false,
  error: null,
  globalLoading: false,
};

export const postsStore = signalStore(
  { providedIn: 'root' }, // to provide the store in the root injector
  withState(initialState),
  withComputed((state) => ({
    postsCount: computed(() => state.posts().length),
  })),
  withMethods((state, postsService = inject(TestBase)) => ({
    addPost(post: any) {
      patchState(state, {
        posts: [...state.posts(), post],
      });
    },
    removePost(postId: number) {
      console.log(`Removing post with ID: ${postId}`);

      patchState(state, {
        posts: state.posts().filter((post) => post.id !== postId),
      });
    },
    // This method is used to update the posts store with multiple posts from request
    addPosts(posts: any[]) {
      patchState(state, {
        posts: [...state.posts(), ...posts],
      });
    },
    loadPosts: rxMethod<void>(
      pipe(
        switchMap(() => {
          // console.log(postsService.getTestData().value());
          // return of();
          return postsService.getTestData().pipe(
            tap((posts: any) => {
              console.log(posts);

              patchState(state, {
                posts: [...state.posts(), ...posts],
                isLoading: false,
                error: null,
              });
            })
          );
        })
      )
    ),
    clearState() {
      patchState(state, {
        posts: [],
        isLoading: false,
        error: null,
      });
    },
    setLoading(isLoading: boolean) {
      patchState(state, { isLoading });
    },
    updateGlobalLoading(isLoading: boolean) {
      patchState(state, { globalLoading: isLoading });
    },
  })),
  withHooks((state) => {
    return {
      onInit() {
        // Initial loading of posts
        console.log('Initializing posts store...');
        state.setLoading(true);
        console.log(state.isLoading());
        state.loadPosts();
        setTimeout(() => {
          console.log(state.isLoading());
        }, 3500);
      },
      onDestroy() {
        state.clearState();
      },
    };
  })
);
