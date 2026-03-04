import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  api = "http://localhost:3001/orders";
  historyApi = "http://localhost:3001/history";

  constructor(private http: HttpClient) {}

  getOrders(){
    return this.http.get(this.api);
  }

  addOrder(data:any){
    return this.http.post(this.api,data);
  }

  updateOrder(id:any,data:any){
    return this.http.put(this.api+"/"+id,data);
  }

  deleteOrder(id:any){
    return this.http.delete(this.api+"/"+id);
  }

  addHistory(data:any){
    return this.http.post(this.historyApi,data);
  }

  getHistory(){
    return this.http.get(this.historyApi);
  }

  deleteHistory(id:any){
    return this.http.delete(this.historyApi+"/"+id);
  }

}