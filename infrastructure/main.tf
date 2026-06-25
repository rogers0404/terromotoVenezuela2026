terraform {
  required_providers {
    vercel = {
      source  = "vercel/vercel"
      version = "~> 1.0"
    }
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.0"
    }
  }
  backend "s3" {
    bucket = "encuentrame-tfstate"
    key    = "prod/terraform.tfstate"
    region = "us-east-1"
  }
}

# ── Vercel Project ────────────────────────────────────────────
provider "vercel" {
  api_token = var.vercel_api_token
}

resource "vercel_project" "app" {
  name      = "encuentrame-venezuela"
  framework = "nextjs"

  git_repository = {
    type = "github"
    repo = var.github_repo
  }

  environment = [
    { key = "NEXT_PUBLIC_SUPABASE_URL", value = var.supabase_url, target = ["production", "preview"] },
    { key = "NEXT_PUBLIC_SUPABASE_ANON_KEY", value = var.supabase_anon_key, target = ["production", "preview"] },
    { key = "SUPABASE_SERVICE_ROLE_KEY", value = var.supabase_service_role_key, target = ["production"], sensitive = true },
    { key = "OPENAI_API_KEY", value = var.openai_api_key, target = ["production"], sensitive = true },
  ]
}

resource "vercel_project_domain" "app" {
  project_id = vercel_project.app.id
  domain     = var.domain
}

# ── Cloudflare DNS & WAF ──────────────────────────────────────
provider "cloudflare" {
  api_token = var.cloudflare_api_token
}

resource "cloudflare_record" "app" {
  zone_id = var.cloudflare_zone_id
  name    = "@"
  value   = "cname.vercel-dns.com"
  type    = "CNAME"
  proxied = true
}

resource "cloudflare_rate_limit" "api" {
  zone_id   = var.cloudflare_zone_id
  threshold = 100
  period    = 60
  action {
    mode    = "ban"
    timeout = 300
  }
  match {
    request { url_pattern = "${var.domain}/api/*" }
  }
}

# ── Variables ─────────────────────────────────────────────────
variable "vercel_api_token" { sensitive = true }
variable "cloudflare_api_token" { sensitive = true }
variable "cloudflare_zone_id" {}
variable "github_repo" { default = "your-org/encuentrame-venezuela" }
variable "domain" { default = "encuentrame.ve" }
variable "supabase_url" {}
variable "supabase_anon_key" {}
variable "supabase_service_role_key" { sensitive = true }
variable "openai_api_key" { sensitive = true }

output "deployment_url" {
  value = "https://${var.domain}"
}
