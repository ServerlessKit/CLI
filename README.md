# ServerlessKit CLI

Command-line interface for managing ServerlessKit projects, deployments, and BYOC infrastructure.

[![npm version](https://badge.fury.io/js/@serverlesskit/cli.svg)](https://badge.fury.io/js/@serverlesskit/cli)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-16+-blue.svg)](https://nodejs.org)

## Installation

```bash
# Install globally
npm install -g @serverlesskit/cli

# Or use with npx
npx @serverlesskit/cli
```

## Quick Start

```bash
# Initialize new project
sk init my-saas-app --template=stripe-saas

# Deploy to hosted infrastructure
sk deploy --env=production

# View logs
sk logs --follow

# Manage BYOC infrastructure
sk byoc deploy --region=us-east-1
```

## Commands

### Project Management
- `sk init <name>` - Initialize new project from templates
- `sk config` - Configure API keys and workspace settings
- `sk status` - Show project status and health

### Deployment
- `sk deploy [--env=<env>]` - Deploy to hosted or BYOC infrastructure  
- `sk rollback [--version=<version>]` - Rollback to previous version
- `sk destroy` - Destroy infrastructure (BYOC only)

### Monitoring
- `sk logs [--follow] [--service=<service>]` - View application logs
- `sk metrics` - View usage metrics and analytics
- `sk health` - Check service health status

### BYOC Management
- `sk byoc init` - Initialize BYOC infrastructure
- `sk byoc deploy` - Deploy BYOC infrastructure 
- `sk byoc status` - Check BYOC deployment status
- `sk byoc logs` - View BYOC infrastructure logs

### Connectors
- `sk connectors list` - List available connectors
- `sk connectors install <name>` - Install connector
- `sk connectors configure <name>` - Configure connector settings

### Billing & Usage
- `sk billing` - View usage and billing information
- `sk usage` - View detailed usage metrics
- `sk limits` - View plan limits and quotas

## Configuration

Create `.serverlesskit/config.yml`:

```yaml
workspace_id: ws_...
api_key: sk_...
environment: development
region: us-east-1

# BYOC Configuration
byoc:
  aws_account_id: "123456789012"
  vpc_id: vpc-...
  subnet_ids:
    - subnet-...
    - subnet-...
```

## Templates

Available project templates:
- `stripe-saas` - SaaS with Stripe billing
- `multi-tenant` - Multi-tenant architecture
- `marketplace` - Two-sided marketplace
- `api-service` - REST API service
- `workflow-engine` - Temporal workflows

## Documentation

- [CLI Reference](https://docs.serverlesskit.com/cli)
- [BYOC Guide](https://docs.serverlesskit.com/byoc)  
- [Templates](https://docs.serverlesskit.com/templates)
- [Configuration](https://docs.serverlesskit.com/cli/config)

## License

MIT License - see [LICENSE](LICENSE) for details.
