import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ComponentAComponent } from './shared/components/component-a/component-a.component';
import { ComponentBComponent } from './shared/components/component-b/component-b.component';
@NgModule({
  declarations: [
    AppComponent,
    ComponentAComponent,
    ComponentBComponent,
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
