import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import {tap} from 'rxjs/operators';


export interface Content
{
  _id: string,
  type: string,
  title: string,
  year: number,
  genre: string,
  image: string,
}


@Injectable({
  providedIn: 'root'
})
export class ContentService {

  apiUrl = 'http://localhost:3000/api/contents';
  
  private contentSubject = new BehaviorSubject<Content[]>([]);
  content$ = this.contentSubject.asObservable();

  constructor(private http:HttpClient) {}

  loadContent(): void{
    this.http.get<Content[]>(this.apiUrl).subscribe({
      next: (data)=> this.contentSubject.next(data),
      error: (err)=> console.log("Ошибка загрузки", err)
    });
  }


  addContent(content:Content){
    return this.http.post<Content>(this.apiUrl, content).pipe(
      tap((newContent)=>{
        const current = this.contentSubject.getValue();
        this.contentSubject.next([...current, newContent]);
      })
    );
  }


  getContentById(id: string): Observable<Content> {
    return this.http.get<Content>(`${this.apiUrl}/${id}`);
  }

}
