import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { ComponentHeaderComponent } from './app/component-header/component-header.component';
import { environment } from './environments/environment';
import { UserComponent } from './app/user/user.component';
import { platform } from 'os';
import { AppComponent } from './app/app.component';

if (environment.production) {
  enableProdMode();
}

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));

// platformBrowserDynamic().bootstrapModule(AppComponent)
//   .catch(err => console.error(err));

// platformBrowserDynamic().bootstrapModule(ComponentHeaderComponent)
//   .catch(err => console.error(err));

// platformBrowserDynamic().bootstrapModule(UserComponent)
//   .catch(err => console.error(err));