import { Layout, LegacyCard} from '@shopify/polaris';
import React from 'react';
// import { ButtonExample } from '../components/Button';

export function LayoutExample() {
  return (
      <Layout>
        <Layout.Section>
          <LegacyCard title="Online store dashboard" sectioned>
            <p>View a summary of your online store’s performance.</p>
          </LegacyCard>
        </Layout.Section>
      </Layout>
    
  );
}