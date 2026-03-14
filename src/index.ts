import { bootstrap, runMigrations } from '@vendure/core';
import { config } from './vendure-config';

bootstrap(config)
    .catch(err => {
        console.log(err);
    });
