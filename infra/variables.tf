variable "subscription_id" {
  description = "Azure subscription to deploy into (set in terraform.tfvars)"
  type        = string
  sensitive   = true
}

variable "location" {
  description = "Azure region for all resources"
  type        = string
  default     = "westeurope" # Amsterdam
}

variable "project" {
  description = "Short project name, used as part of every resource name"
  type        = string
  default     = "taskmanager"
}

variable "environment" {
  description = "Deployment environment, used as a resource name suffix"
  type        = string
  default     = "dev"

  validation {
    condition     = contains(["dev", "test", "prod"], var.environment)
    error_message = "environment must be one of: dev, test, prod."
  }
}
