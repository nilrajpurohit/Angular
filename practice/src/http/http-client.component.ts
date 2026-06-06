import { Component } from "@angular/core";
import { HttpClient, HttpParams, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";

interface Post {
    userId: number,
    id: number,
    title: string,
    body: string
}

interface Todo {
    id: number,
    todo: string,
    userId: number
}

@Component({
    selector: 'http-client',
    template: ``,
})

export class HttpClientComponent {
    posts:Post[] = [];
    constructor(private http:HttpClient) {
        this.getTodos(5).subscribe((data) => { console.log(data) });
        // this.deletePost();
        // this.updateTitleOfPost();
        // this.updatePost();
        // this.addPost();
        // this.fetchPosts();
    }
    fetchPosts(): void {
        this.http.get<Post[]>('https://jsonplaceholder.typicode.com/posts').subscribe({
            next: (data) => {
                console.log(data);
                this.posts = data;
            },
            error: (error) => {
                console.log(error);
            }
        })
    }
    addPost(): void {
        let post:Post = {
            "userId": 1,
            "id": 101,
            "title": "qui est esse",
            "body": "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
        };
        this.http.post<Post[]>('https://jsonplaceholder.typicode.com/posts', post).subscribe({
            next: (data) => {
                console.log(data);
                this.posts = data;
            },
            error: (error) => {
                console.log(error);
            }
        })
    }
    updatePost(): void {
        let post:Post = {
            "userId": 1,
            "id": 1,
            "title": "qui est esse",
            "body": "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque"
        };
        this.http.put<Post[]>('https://jsonplaceholder.typicode.com/posts/1', post).subscribe({
            next: (data) => {
                console.log(data);
                this.posts = data;
            },
            error: (error) => {
                console.log(error);
            }
        })
    }
    updateTitleOfPost(): void {
        let post:Partial<Post> = {
            "title": "optio molestias id quia eum"
        };
        this.http.patch<Post[]>('https://jsonplaceholder.typicode.com/posts/1', post).subscribe({
            next: (data) => {
                console.log(data);
                this.posts = data;
            },
            error: (error) => {
                console.log(error);
            }
        })
    }
    deletePost():void {
        this.http.delete('https://jsonplaceholder.typicode.com/posts/1').subscribe({
            next: () => {
                console.log('Post with id 1 has been deleted!');
            },
            error: (error) => {
                console.log(error);
            }
        })
    }

    getTodos(limit:number):Observable<Todo[]> {
        const headers = new HttpHeaders({
            // 'Authorization': 'Bearer ' + this.token,
            'Content-Type': 'application/json'
        });
        const params = new HttpParams()
        .set('limit', limit.toString());
      return this.http.get<Todo[]>('https://dummyjson.com/todos', { headers, params });
    }
}