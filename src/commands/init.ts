import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import fs from 'fs-extra';
import path from 'path';
import { TemplateManager } from '../utils/templates';
import { ConfigManager } from '../utils/config';

export async function initCommand(name: string, options: any) {
  console.log(chalk.blue(`\n🚀 Initializing ServerlessKit project: ${name}`));
  
  const templateManager = new TemplateManager();
  const config = new ConfigManager();
  
  // Get available templates
  const templates = await templateManager.getAvailableTemplates();
  
  let selectedTemplate = options.template;
  
  // If template not specified, prompt user
  if (!selectedTemplate || !templates.find(t => t.id === selectedTemplate)) {
    const answers = await inquirer.prompt([
      {
        type: 'list',
        name: 'template',
        message: 'Choose a project template:',
        choices: templates.map(t => ({
          name: `${t.name} - ${t.description}`,
          value: t.id
        }))
      }
    ]);
    selectedTemplate = answers.template;
  }
  
  const template = templates.find(t => t.id === selectedTemplate);
  if (!template) {
    console.error(chalk.red(`❌ Template '${selectedTemplate}' not found`));
    process.exit(1);
  }
  
  // Determine target directory
  const targetDir = options.directory || name;
  const fullPath = path.resolve(targetDir);
  
  // Check if directory exists
  if (await fs.pathExists(fullPath)) {
    const { overwrite } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'overwrite',
        message: `Directory '${targetDir}' already exists. Overwrite?`,
        default: false
      }
    ]);
    
    if (!overwrite) {
      console.log(chalk.yellow('❌ Project initialization cancelled'));
      process.exit(0);
    }
    
    await fs.remove(fullPath);
  }
  
  // Create project from template
  const spinner = ora('Creating project from template...').start();
  
  try {
    await templateManager.createProject(selectedTemplate, fullPath, {
      projectName: name,
      timestamp: new Date().toISOString()
    });
    
    spinner.succeed('Project created successfully');
    
    // Initialize configuration
    const projectConfig = {
      name,
      template: selectedTemplate,
      created: new Date().toISOString(),
      workspace_id: config.get('workspace_id'),
      api_key: config.get('api_key')
    };
    
    await fs.writeJSON(path.join(fullPath, '.serverlesskit', 'config.json'), projectConfig, { spaces: 2 });
    
    console.log(chalk.green(`\n✅ Project '${name}' created successfully!`));
    console.log(chalk.blue(`\nNext steps:`));
    console.log(`  cd ${targetDir}`);
    console.log(`  sk deploy`);
    
  } catch (error) {
    spinner.fail('Failed to create project');
    console.error(chalk.red(`Error: ${error.message}`));
    process.exit(1);
  }
}
