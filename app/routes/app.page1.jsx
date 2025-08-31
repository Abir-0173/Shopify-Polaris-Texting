import { Page, Layout, LegacyCard, Card } from "@shopify/polaris";
import React from "react";
import { ButtonExample } from "../components/Button";
import { TitleBar } from "@shopify/app-bridge-react";

export default function page1() {
  return (
    <Page>
      <TitleBar title="Test Page" />
      <Layout>
        <Layout.Section>
          <LegacyCard title="Section" sectioned>
            <Card>
              <p>View a summary of your online store’s performance.</p>
            </Card>
            <Card>
              <p>View a summary of your online store’s performance.</p>
            </Card>
          </LegacyCard>
          <ButtonExample />
        </Layout.Section>
      </Layout>
    </Page>
  );
}
