import { Component, OnInit } from '@angular/core';
import { PublicUserService } from 'src/app/services/public-user.service';

@Component({
  selector: 'app-public-client',
  templateUrl: './public-client.component.html',
  styleUrls: ['./public-client.component.css']
})
export class PublicClientComponent implements OnInit{

  user: any;

  constructor(private PublicUserService: PublicUserService) { }

  ngOnInit(): void {
    this.user = this.PublicUserService.getUserInfo();
  }
}