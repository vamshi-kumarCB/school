import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(private _httpClient:HttpClient) { }

  private apiURL:any="https://62b9299dff109cd1dc8ca34f.mockapi.io/students";


  createstudent(data:any):Observable<any>{
    return this._httpClient.post(this.apiURL,data);

  }
  getStudents():Observable<any>{
    return this._httpClient.get(this.apiURL);

  }
  getStudent(id:number):Observable<any>{
    return this._httpClient.get(this.apiURL+"/"+id);

  }
  getsort(column:string,order:string):Observable<any>{
    return this._httpClient.get(this.apiURL+"?sortBy="+column+"&order="+order);
  }

  getpagination(item:any,page:any):Observable<any>{
      return this._httpClient.get(this.apiURL+"?limit="+item+"&page="+page);
  }

  getsearch(term:any):Observable<any>{
    return this._httpClient.get(+this.apiURL+"?filter="+term);
  }

  updatestudent(id:any,data:any):Observable<any>{
    return this._httpClient.put(this.apiURL+"/"+id,data);
  }
  
  deletestudent(id:any){
    return this._httpClient.delete(this.apiURL+"/"+id);

  }
}
