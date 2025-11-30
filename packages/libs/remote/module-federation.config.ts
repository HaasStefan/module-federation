import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
  name: 'remote',
  exposes: {
    './Routes': 'packages/libs/remote/src/app/remote-entry/entry.routes.ts',
    './Utils': 'packages/libs/remote/src/app/remote-entry/utils.ts',
  },
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;
