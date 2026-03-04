import { Component,OnInit } from '@angular/core';
import { OrderService } from '../../../../services/order.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
selector:'app-order-history',
imports:[FormsModule, CommonModule],
templateUrl:'./order-history.html',
styleUrls:['./order-history.scss']
})
export class OrderHistory implements OnInit{

history:any=[];

constructor(private orderService:OrderService){}

ngOnInit(){
this.loadHistory();
}

loadHistory(){
this.orderService.getHistory().subscribe(res=>{
this.history=res;
})
}

delete(id:any){
this.orderService.deleteHistory(id).subscribe(()=>{
this.loadHistory();
})
}

}