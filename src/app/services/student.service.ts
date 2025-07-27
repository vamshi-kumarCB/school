import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(private _httpClient:HttpClient) { }


  createstudent(data:any):Observable<any>{
    return this._httpClient.post("https://62b9299dff109cd1dc8ca34f.mockapi.io/students",data);

  }
  getStudents():Observable<any>{
    return this._httpClient.get("https://62b9299dff109cd1dc8ca34f.mockapi.io/students");

  }
  getStudent(id:number):Observable<any>{
    return this._httpClient.get("https://62b9299dff109cd1dc8ca34f.mockapi.io/students/"+id);

  }
  getsort(column:string,order:string):Observable<any>{
    return this._httpClient.get("https://62b9299dff109cd1dc8ca34f.mockapi.io/students?sortBy="+column+"&order="+order);
  }

  getpagination(item:any,page:any):Observable<any>{
      return this._httpClient.get("https://62b9299dff109cd1dc8ca34f.mockapi.io/students?limit="+item+"&page="+page);
  }

  getsearch(term:any):Observable<any>{
    return this._httpClient.get("https://62b9299dff109cd1dc8ca34f.mockapi.io/students?filter="+term);
  }

  updatestudent(id:any,data:any):Observable<any>{
    return this._httpClient.put("https://62b9299dff109cd1dc8ca34f.mockapi.io/students/"+id,data);
  }
  
  deletestudent(id:any){
    return this._httpClient.delete("https://62b9299dff109cd1dc8ca34f.mockapi.io/students/"+id);

  }
}
