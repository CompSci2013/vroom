// src/app/app.module.ts
// VERSION 7 (Section 315) - Added IS_POPOUT_PROVIDER
// Replaces VERSION 6 from Section 314

import { ErrorHandler, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';

// PrimeNG modules
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

// Framework services and tokens
import { GlobalErrorHandler, HttpErrorInterceptor } from './framework/services';
import { IS_POPOUT_PROVIDER } from './framework/tokens';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './features/home/home.component';
import { DiscoverComponent } from './features/discover/discover.component';
import { PopoutComponent } from './features/popout/popout.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    DiscoverComponent,
    PopoutComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    HttpClientModule,
    ToastModule
  ],
  providers: [
    MessageService,
    IS_POPOUT_PROVIDER,
    {
      provide: ErrorHandler,
      useClass: GlobalErrorHandler
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpErrorInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
