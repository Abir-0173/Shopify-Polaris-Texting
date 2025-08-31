import {
  Page,
  Button,
} from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";
import { LayoutExample } from "../additional2/app.page1";

export default function AdditionalPage() {
  return (
    <Page>
      <TitleBar title="Additional page" />
      <LayoutExample/>
      <Button variant="primary" tone="success">Click me</Button>
    </Page>
  );
}

