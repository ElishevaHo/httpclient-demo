import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { inject } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

  
