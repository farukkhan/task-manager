terraform {
  # Version of the Terraform CLI itself (I have 1.16.6)
  required_version = ">= 1.9"

  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm" # registry.terraform.io/hashicorp/azurerm
      version = "~> 4.0"            # >= 4.0, < 5.0  ≈ NuGet [4.0, 5.0)
    }
  }

  # Partial configuration: the key comes from env/<environment>.backend.hcl
  # at `terraform init`, because backend blocks can't use variables.
  backend "azurerm" {
    resource_group_name  = "rg-tfstate"
    storage_account_name = "sttfstatefaruk01"
    container_name       = "tfstate"
    use_azuread_auth     = true
  }
}

provider "azurerm" {
  # Required block, even when empty; used to tune provider behaviour
  features {}

  # Required since azurerm 4.0; value comes from terraform.tfvars
  subscription_id = var.subscription_id
}

 