#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { initCommand } from './commands/init';
import { deployCommand } from './commands/deploy';
import { configCommand } from './commands/config';
import { statusCommand } from './commands/status';
import { logsCommand } from './commands/logs';
import { connectorsCommand } from './commands/connectors';
import { billingCommand } from './commands/billing';
import { byocCommand } from './commands/byoc';
import { AuthManager } from './utils/auth';
import { ConfigManager } from './utils/config';

const program = new Command();

program
  .name('sk')
  .description('ServerlessKit CLI - Build and deploy multi-tenant SaaS applications')
  .version('1.0.0');

// Global options
program
  .option('--api-key <key>', 'ServerlessKit API key')
  .option('--workspace <id>', 'Workspace ID')
  .option('--config <path>', 'Config file path')
  .option('--verbose', 'Verbose output')
  .hook('preAction', async (thisCommand) => {
    // Initialize auth and config managers
    const auth = new AuthManager();
    const config = new ConfigManager();
    
    // Load configuration
    await config.load(thisCommand.opts().config);
    
    // Set API key and workspace from options or config
    const apiKey = thisCommand.opts().apiKey || config.get('api_key');
    const workspace = thisCommand.opts().workspace || config.get('workspace_id');
    
    if (!apiKey || !workspace) {
      console.error(chalk.red('❌ API key and workspace ID are required'));
      console.log(chalk.yellow('Run: sk config set --api-key=<key> --workspace=<id>'));
      process.exit(1);
    }
    
    auth.setCredentials(apiKey, workspace);
  });

// Project management commands
program
  .command('init')
  .description('Initialize new ServerlessKit project')
  .argument('<name>', 'Project name')
  .option('-t, --template <template>', 'Project template', 'stripe-saas')
  .option('-d, --directory <dir>', 'Target directory')
  .action(initCommand);

program
  .command('deploy')
  .description('Deploy project to ServerlessKit')
  .option('-e, --env <environment>', 'Target environment', 'development')
  .option('--dry-run', 'Show what would be deployed without deploying')
  .action(deployCommand);

program
  .command('status')
  .description('Show project and deployment status')
  .action(statusCommand);

// Configuration commands
program
  .command('config')
  .description('Manage CLI configuration')
  .addCommand(configCommand);

// Monitoring commands
program
  .command('logs')
  .description('View application logs')
  .option('-f, --follow', 'Follow logs in real-time')
  .option('-s, --service <service>', 'Filter by service')
  .option('-n, --lines <number>', 'Number of lines to show', '100')
  .action(logsCommand);

// Connector commands
program
  .command('connectors')
  .description('Manage connectors')
  .addCommand(connectorsCommand);

// Billing commands  
program
  .command('billing')
  .description('View billing and usage information')
  .addCommand(billingCommand);

// BYOC commands
program
  .command('byoc')
  .description('Manage BYOC infrastructure')
  .addCommand(byocCommand);

// Health check command
program
  .command('health')
  .description('Check ServerlessKit API connectivity')
  .action(async () => {
    const auth = new AuthManager();
    const isHealthy = await auth.healthCheck();
    
    if (isHealthy) {
      console.log(chalk.green('✅ ServerlessKit API is accessible'));
    } else {
      console.log(chalk.red('❌ Cannot connect to ServerlessKit API'));
      process.exit(1);
    }
  });

// Error handling
program.configureOutput({
  outputError: (str, write) => write(chalk.red(str))
});

// Parse command line arguments
program.parse();
