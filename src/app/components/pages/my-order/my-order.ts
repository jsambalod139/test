import { Component,OnInit } from '@angular/core';
import { OrderService } from '../../../../services/order.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector:'app-my-order',
  imports:[CommonModule, FormsModule],
  templateUrl:'./my-order.html',
  styleUrls:['./my-order.scss']
})
export class MyOrder implements OnInit{

orders:any=[];
form:any={product:'',qty:''};
editId:any=null;

constructor(private orderService:OrderService){}

ngOnInit(){
this.loadOrders();
}

loadOrders(){
this.orderService.getOrders().subscribe(res=>{
this.orders=res;
})
}

save(){

if(this.editId){
this.orderService.updateOrder(this.editId,this.form).subscribe(()=>{
this.loadOrders();
this.clear();
})
}
else{
this.orderService.addOrder(this.form).subscribe(()=>{
this.loadOrders();
this.clear();
})
}

}

delete(id:any){
this.orderService.deleteOrder(id).subscribe(()=>{
this.loadOrders();
})
}

complete(order:any){

this.orderService.addHistory(order).subscribe(()=>{
this.delete(order.id);
})

}

edit(data:any){
this.editId=data.id;
this.form={...data};
}

clear(){
this.form={product:'',qty:''};
this.editId=null;
}

}