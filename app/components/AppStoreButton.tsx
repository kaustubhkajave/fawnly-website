import { appStoreLink } from "../content/site";

export function AppStoreButton({ campaign = "site-home" }: { campaign?: string }) {
  return <a className="btn btn-primary" href={appStoreLink(campaign)}>Download on the App Store <span aria-hidden="true">↗</span></a>;
}
