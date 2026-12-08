// SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Cloudoperators contributors
// SPDX-License-Identifier: Apache-2.0

import type { ReactNode } from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Greenhouse the Operations Platform',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Greenhouse is a Kubernetes native operations platform that centralizes
        orchestration of tooling, access, and automation for large-scale cloud infrastructure.
      </>
    ),
  },
  {
    title: 'Infrastructure at a Glance',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        A holistic and customizable dasboards for ultimate visibility into your infrastructure
      </>
    ),
  },
  {
    title: 'Observable by Default',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Metrics, structured logs and ready-to-use dashboards ship out
        of the box so you can operate with confidence.
      </>
    ),
  },
  {
    title: 'Security & Compliance',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Automated vulnerability and compliance scans and dashboards via Heureka
        plugin providing instant visibility into the cloud compliance landscape.
      </>
    ),
  },
  {
    title: 'Extensible Ecosystem',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Develop extensions and plugins for your needs and expose them via the
        Juno UI library.
      </>
    ),
  },
  {
    title: 'Tooling Autodiscovery and Configuration',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Get your tooling derived from the cluster metadata and ingested from
        already deployed tooling for seamless integration.
      </>
    ),
  },
  {
    title: 'Automated Notification and Alert Propagation',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Automatically route notifications and alerts to the right teams based
        on tools and components ownership.
      </>
    ),
  },
  {
    title: 'Sustainability out of the Box',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Collect and analyze logs from your infrastructure to calculate a set of
        sustainability metrics for your compliance and CO₂ reporting. Customize
        it for your organizational needs.
      </>
    ),
  },
  {
    title: 'Gardener as a First-Class Citizen',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Just put a label on a Gardener cluster and Greenhouse immediately knows
        how and what to deploy.
      </>
    ),
  },
  {
    title: 'Seamless Permission Management',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Manage access and permissions in a declarative way that scales with your
        infrastructure and based on your team setup.
      </>
    ),
  },
];

function Feature({ title, Svg, description }: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
