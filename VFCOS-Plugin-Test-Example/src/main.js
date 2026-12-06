'use strict';

module.exports = {
  async start(api) {
    await api.registerCommand(
      'plugintest',
      'Check that the VFCOS test plugin is running.',
      async context => {
        const config = await api.getConfig();
        const name = context.args.length ? context.args.join(' ') : context.user.username;
        return `${config.greeting}, ${name}! The plugin is running in this server.`;
      }
    );
  }
};
