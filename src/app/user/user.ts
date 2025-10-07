import { Component, OnDestroy, OnInit, OnChanges, DoCheck, AfterViewChecked, AfterViewInit, AfterContentChecked, AfterContentInit,  } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.scss'
})
export class User implements OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  //lifecycle complete 8 hooks
  //why there are error in implements?

  constructor(private router: Router) {
    console.log('User: constructor');
  }

  ngOnInit() {
    console.log('User: ngOnInit');
  }

  ngOnChanges() {
    console.log('User: ngOnChanges');
  }
  ngDoCheck() {
    console.log('User: ngDoCheck');
  }
  ngAfterContentInit() {
    console.log('User: ngAfterContentInit');
  }
  ngAfterContentChecked() {
    console.log('User: ngAfterContentChecked');
  }
  ngAfterViewInit() {
    console.log('User: ngAfterViewInit');
  }
  ngAfterViewChecked() {
    console.log('User: ngAfterViewChecked');
  }
  ngOnDestroy() {
    console.log('User: ngOnDestroy');
  }

  onSubmit() {
    this.router.navigate(['/other']);
  }

}
