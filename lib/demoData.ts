export type KpiKey = 'openAlerts' | 'avgRiskScore' | 'inTransit' | 'deliveringSoon';

export type RiskBucket = {
  label: string;
  value: number;
};

export type AlertOverTimePoint = {
  day: string;
  value: number;
};

export type OrderStatus = 'In Transit' | 'Delayed' | 'Out for Delivery' | 'Delivered';

export type RiskLevel = 'Low' | 'Medium' | 'High';

export type TimelineEventStatus = 'past' | 'current' | 'upcoming';

export type TimelineEvent = {
  id: string;
  label: string;
  timestamp: string;
  status: TimelineEventStatus;
};

export type OrderIssueSeverity = 'low' | 'medium' | 'high';

export type OrderIssue = {
  id: string;
  title: string;
  severity: OrderIssueSeverity;
  description: string;
};

export type RecommendedActionImpact = 'low' | 'medium' | 'high';

export type RecommendedAction = {
  id: string;
  label: string;
  impact: RecommendedActionImpact;
  suggestedBy: string;
};

export type AtRiskOrder = {
  orderId: string;
  customer: string;
  status: OrderStatus;
  deliveryDate: string;
  risk: RiskLevel;
  timeline: TimelineEvent[];
  issues: OrderIssue[];
  actions: RecommendedAction[];
};

export const kpiValues: Record<KpiKey, number> = {
  openAlerts: 18,
  avgRiskScore: 72,
  inTransit: 324,
  deliveringSoon: 91,
};

export const kpiValuesDemo: Record<KpiKey, number> = {
  openAlerts: 9,
  avgRiskScore: 38,
  inTransit: 412,
  deliveringSoon: 134,
};

export const riskDistribution: RiskBucket[] = [
  { label: 'Low (0-39)', value: 42 },
  { label: 'Medium (40-69)', value: 33 },
  { label: 'High (70-89)', value: 19 },
  { label: 'Critical (90-100)', value: 6 },
];

export const riskDistributionDemo: RiskBucket[] = [
  { label: 'Low (0-39)', value: 63 },
  { label: 'Medium (40-69)', value: 24 },
  { label: 'High (70-89)', value: 11 },
  { label: 'Critical (90-100)', value: 2 },
];

export const alertsOverTime: AlertOverTimePoint[] = [
  { day: 'Mon', value: 12 },
  { day: 'Tue', value: 15 },
  { day: 'Wed', value: 11 },
  { day: 'Thu', value: 18 },
  { day: 'Fri', value: 22 },
  { day: 'Sat', value: 16 },
  { day: 'Sun', value: 14 },
];

export const alertsOverTimeDemo: AlertOverTimePoint[] = [
  { day: 'Mon', value: 7 },
  { day: 'Tue', value: 8 },
  { day: 'Wed', value: 6 },
  { day: 'Thu', value: 9 },
  { day: 'Fri', value: 12 },
  { day: 'Sat', value: 5 },
  { day: 'Sun', value: 4 },
];

export const atRiskOrders: AtRiskOrder[] = [
  {
    orderId: 'DP-48219',
    customer: 'Northwind Markets',
    status: 'Delayed',
    deliveryDate: 'Today · 17:30',
    risk: 'High',
    timeline: [
      {
        id: '48219-1',
        label: 'Picked up from origin hub',
        timestamp: 'Today · 09:05',
        status: 'past',
      },
      {
        id: '48219-2',
        label: 'Arrived at regional sort center',
        timestamp: 'Today · 12:42',
        status: 'past',
      },
      {
        id: '48219-3',
        label: 'Linehaul departure delayed · weather',
        timestamp: 'Today · 14:15',
        status: 'current',
      },
      {
        id: '48219-4',
        label: 'Out for delivery',
        timestamp: 'Today · 16:30 (ETA)',
        status: 'upcoming',
      },
    ],
    issues: [
      {
        id: '48219-i1',
        title: 'Linehaul departure missed SLA',
        severity: 'high',
        description: 'Trailer departed hub 52 minutes behind schedule due to weather hold.',
      },
      {
        id: '48219-i2',
        title: 'Customer communication risk',
        severity: 'medium',
        description: 'Customer has no proactive notification enabled for same-day delays.',
      },
    ],
    actions: [
      {
        id: '48219-a1',
        label: 'Trigger proactive delay notification (SMS + email)',
        impact: 'high',
        suggestedBy: 'Playbook · Same-day retail',
      },
      {
        id: '48219-a2',
        label: 'Offer delivery window adjustment for tonight or tomorrow AM',
        impact: 'medium',
        suggestedBy: 'Agent · Prior interaction',
      },
      {
        id: '48219-a3',
        label: 'Flag route for dispatcher review in next 30 minutes',
        impact: 'medium',
        suggestedBy: 'Routing engine',
      },
    ],
  },
  {
    orderId: 'DP-48197',
    customer: 'Acme Retail East',
    status: 'In Transit',
    deliveryDate: 'Today · 19:10',
    risk: 'Medium',
    timeline: [
      {
        id: '48197-1',
        label: 'Loaded at origin facility',
        timestamp: 'Today · 07:30',
        status: 'past',
      },
      {
        id: '48197-2',
        label: 'Departed cross-dock',
        timestamp: 'Today · 11:15',
        status: 'past',
      },
      {
        id: '48197-3',
        label: 'En route to destination city',
        timestamp: 'Today · 14:50',
        status: 'current',
      },
      {
        id: '48197-4',
        label: 'Out for delivery',
        timestamp: 'Today · 18:05 (ETA)',
        status: 'upcoming',
      },
    ],
    issues: [
      {
        id: '48197-i1',
        title: 'Tight handoff window at destination facility',
        severity: 'medium',
        description:
          'Current ETA into destination facility is within 18 minutes of driver start time.',
      },
    ],
    actions: [
      {
        id: '48197-a1',
        label: 'Notify destination lead about tight arrival window',
        impact: 'medium',
        suggestedBy: 'Ops policy',
      },
      {
        id: '48197-a2',
        label: 'Enable real-time tracking link for store manager',
        impact: 'low',
        suggestedBy: 'CX playbook',
      },
    ],
  },
  {
    orderId: 'DP-48103',
    customer: 'Urban Fresh Grocers',
    status: 'Out for Delivery',
    deliveryDate: 'Today · 20:05',
    risk: 'High',
    timeline: [
      {
        id: '48103-1',
        label: 'Arrived at local depot',
        timestamp: 'Today · 08:24',
        status: 'past',
      },
      {
        id: '48103-2',
        label: 'Loaded on route 18',
        timestamp: 'Today · 10:10',
        status: 'past',
      },
      {
        id: '48103-3',
        label: 'Stop 9 of 16 · running 21 min behind',
        timestamp: 'Today · 15:32',
        status: 'current',
      },
      {
        id: '48103-4',
        label: 'Customer delivery window 19:30–20:00',
        timestamp: 'Today · 19:30 (ETA)',
        status: 'upcoming',
      },
    ],
    issues: [
      {
        id: '48103-i1',
        title: 'Route congestion around city core',
        severity: 'high',
        description: 'Live traffic adding ~18 minutes vs baseline on current segment.',
      },
      {
        id: '48103-i2',
        title: 'Perishable SKUs onboard',
        severity: 'medium',
        description: 'Shipment contains chilled produce with limited hold time.',
      },
    ],
    actions: [
      {
        id: '48103-a1',
        label: 'Send updated ETA with high-precision tracking link',
        impact: 'high',
        suggestedBy: 'CX playbook',
      },
      {
        id: '48103-a2',
        label: 'Notify store GM if ETA moves outside 20:15',
        impact: 'medium',
        suggestedBy: 'Store SLA',
      },
      {
        id: '48103-a3',
        label: 'Escalate perishable handling checklist to driver',
        impact: 'medium',
        suggestedBy: 'Quality policy',
      },
    ],
  },
  {
    orderId: 'DP-48044',
    customer: 'Central Health System',
    status: 'Delayed',
    deliveryDate: 'Tomorrow · 09:20',
    risk: 'High',
    timeline: [
      {
        id: '48044-1',
        label: 'Loaded at pharma hub',
        timestamp: 'Today · 06:45',
        status: 'past',
      },
      {
        id: '48044-2',
        label: 'Temperature exception cleared',
        timestamp: 'Today · 09:05',
        status: 'past',
      },
      {
        id: '48044-3',
        label: 'Held for manual QA review',
        timestamp: 'Today · 11:40',
        status: 'current',
      },
      {
        id: '48044-4',
        label: 'Secondary linehaul to hospital campus',
        timestamp: 'Tomorrow · 06:15 (ETA)',
        status: 'upcoming',
      },
    ],
    issues: [
      {
        id: '48044-i1',
        title: 'Cold-chain integrity check in progress',
        severity: 'high',
        description:
          'Sensor reported brief deviation above 8°C, pending pharmacist review before release.',
      },
      {
        id: '48044-i2',
        title: 'Critical clinical inventory',
        severity: 'high',
        description: 'Shipment tagged as OR-critical with procedures scheduled for tomorrow.',
      },
    ],
    actions: [
      {
        id: '48044-a1',
        label: 'Alert hospital receiving dock about potential early-morning arrival shift',
        impact: 'high',
        suggestedBy: 'Healthcare playbook',
      },
      {
        id: '48044-a2',
        label: 'Request pharmacist to prioritize QA clearance within 45 minutes',
        impact: 'high',
        suggestedBy: 'Ops supervisor',
      },
    ],
  },
  {
    orderId: 'DP-47988',
    customer: 'Coastal Pharmacy Group',
    status: 'In Transit',
    deliveryDate: 'Tomorrow · 11:45',
    risk: 'Medium',
    timeline: [
      {
        id: '47988-1',
        label: 'Departed coastal DC',
        timestamp: 'Today · 13:20',
        status: 'past',
      },
      {
        id: '47988-2',
        label: 'Arrived at overnight linehaul hub',
        timestamp: 'Today · 18:40',
        status: 'current',
      },
      {
        id: '47988-3',
        label: 'Sort to AM pharmacy route',
        timestamp: 'Tomorrow · 05:30 (ETA)',
        status: 'upcoming',
      },
    ],
    issues: [
      {
        id: '47988-i1',
        title: 'Hub operating with reduced staff',
        severity: 'medium',
        description: 'Staffing 20% below plan on tonight shift at hub C-17.',
      },
    ],
    actions: [
      {
        id: '47988-a1',
        label: 'Confirm priority unloading for healthcare lane',
        impact: 'medium',
        suggestedBy: 'Hub playbook',
      },
    ],
  },
  {
    orderId: 'DP-47912',
    customer: 'Nimbus Electronics',
    status: 'In Transit',
    deliveryDate: 'Tomorrow · 14:10',
    risk: 'Low',
    timeline: [
      {
        id: '47912-1',
        label: 'Consolidated at origin DC',
        timestamp: 'Today · 10:10',
        status: 'past',
      },
      {
        id: '47912-2',
        label: 'Linehaul departure on time',
        timestamp: 'Today · 16:00',
        status: 'current',
      },
      {
        id: '47912-3',
        label: 'Final mile sort',
        timestamp: 'Tomorrow · 09:20 (ETA)',
        status: 'upcoming',
      },
    ],
    issues: [
      {
        id: '47912-i1',
        title: 'Signature required at delivery',
        severity: 'low',
        description: 'Customer must be present; no secure drop option enabled.',
      },
    ],
    actions: [
      {
        id: '47912-a1',
        label: 'Send reminder about required signature 1 hour before ETA',
        impact: 'low',
        suggestedBy: 'CX automation',
      },
    ],
  },
  {
    orderId: 'DP-47876',
    customer: 'Summit Outfitters',
    status: 'Out for Delivery',
    deliveryDate: 'Tomorrow · 16:00',
    risk: 'Low',
    timeline: [
      {
        id: '47876-1',
        label: 'Received at local depot',
        timestamp: 'Today · 17:05',
        status: 'past',
      },
      {
        id: '47876-2',
        label: 'Scheduled on tomorrow PM route',
        timestamp: 'Today · 19:45',
        status: 'current',
      },
      {
        id: '47876-3',
        label: 'Out for delivery',
        timestamp: 'Tomorrow · 14:30 (ETA)',
        status: 'upcoming',
      },
    ],
    issues: [
      {
        id: '47876-i1',
        title: 'Rural delivery territory',
        severity: 'low',
        description: 'Route has historically higher variance due to distance between stops.',
      },
    ],
    actions: [
      {
        id: '47876-a1',
        label: 'Confirm driver has gate/lockbox instructions',
        impact: 'low',
        suggestedBy: 'Territory notes',
      },
    ],
  },
  {
    orderId: 'DP-47835',
    customer: 'Atlas Restaurant Group',
    status: 'Delayed',
    deliveryDate: 'Overdue · 22:15',
    risk: 'High',
    timeline: [
      {
        id: '47835-1',
        label: 'Loaded for overnight foodservice route',
        timestamp: 'Yesterday · 19:40',
        status: 'past',
      },
      {
        id: '47835-2',
        label: 'Mechanical issue reported · truck swap',
        timestamp: 'Yesterday · 22:10',
        status: 'past',
      },
      {
        id: '47835-3',
        label: 'Driver hours-of-service at risk',
        timestamp: 'Today · 03:25',
        status: 'current',
      },
      {
        id: '47835-4',
        label: 'Recovery route planned',
        timestamp: 'Today · 06:10 (ETA)',
        status: 'upcoming',
      },
    ],
    issues: [
      {
        id: '47835-i1',
        title: 'Overnight foodservice delivery missed',
        severity: 'high',
        description: 'Restaurant relies on this delivery for tonight dinner service.',
      },
      {
        id: '47835-i2',
        title: 'Multiple high-value SKUs at risk',
        severity: 'high',
        description: 'Shipment contains specialty proteins with limited shelf life.',
      },
    ],
    actions: [
      {
        id: '47835-a1',
        label: 'Coordinate partial recovery using local market inventory',
        impact: 'high',
        suggestedBy: 'Foodservice playbook',
      },
      {
        id: '47835-a2',
        label: 'Escalate to CX lead for proactive outreach to GM',
        impact: 'high',
        suggestedBy: 'CX escalation',
      },
    ],
  },
];

