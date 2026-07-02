import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { HelloComponent } from './hello.component';
import { TruncatePipe } from './truncate.pipe';
import { AkashPipe } from './akash.pipe';

@NgModule({
  imports:      [ BrowserModule, FormsModule ],
  declarations: [ AppComponent, HelloComponent,TruncatePipe,AkashPipe],
  bootstrap:    [ AppComponent ],
})
export class AppModule { }
