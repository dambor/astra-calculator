import { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Info, Server, Database, HardDrive, Network, Calculator, MapPin } from "lucide-react";
import { Switch } from "./ui/switch";

// Cloud provider regions data
const CLOUD_REGIONS = {
  GCP: [
    { value: "asia-east1", label: "Taiwan, asia-east1" },
    { value: "asia-east2", label: "Hong Kong, asia-east2" },
    { value: "asia-northeast1", label: "Tokyo, asia-northeast1" },
    { value: "asia-northeast2", label: "Osaka, asia-northeast2" },
    { value: "asia-northeast3", label: "Seoul, asia-northeast3" },
    { value: "asia-south1", label: "Mumbai, asia-south1" },
    { value: "asia-south2", label: "Delhi, asia-south2" },
    { value: "asia-southeast1", label: "Singapore, asia-southeast1" },
    { value: "asia-southeast2", label: "Jakarta, asia-southeast2" },
    { value: "australia-southeast1", label: "Sydney, australia-southeast1" },
    { value: "australia-southeast2", label: "Melbourne, australia-southeast2" },
    { value: "europe-central2", label: "Warsaw, europe-central2" },
    { value: "europe-north1", label: "Finland, europe-north1" },
    { value: "europe-southwest1", label: "Madrid, europe-southwest1" },
    { value: "europe-west1", label: "Belgium, europe-west1" },
    { value: "europe-west2", label: "London, europe-west2" },
    { value: "europe-west3", label: "Frankfurt, europe-west3" },
    { value: "europe-west4", label: "Netherlands, europe-west4" },
    { value: "europe-west6", label: "Zurich, europe-west6" },
    { value: "europe-west8", label: "Milan, europe-west8" },
    { value: "europe-west9", label: "Paris, europe-west9" },
    { value: "me-central1", label: "Doha, me-central1" },
    { value: "me-west1", label: "Tel Aviv, me-west1" },
    { value: "northamerica-northeast1", label: "Montreal, northamerica-northeast1" },
    { value: "northamerica-northeast2", label: "Toronto, northamerica-northeast2" },
    { value: "southamerica-east1", label: "Sao Paulo, southamerica-east1" },
    { value: "southamerica-west1", label: "Santiago, southamerica-west1" },
    { value: "us-central1", label: "Iowa, us-central1" },
    { value: "us-east1", label: "South Carolina, us-east1" },
    { value: "us-east4", label: "Northern Virginia, us-east4" },
    { value: "us-east5", label: "Columbus, us-east5" },
    { value: "us-south1", label: "Dallas, us-south1" },
    { value: "us-west1", label: "Oregon, us-west1" },
    { value: "us-west2", label: "Los Angeles, us-west2" },
    { value: "us-west3", label: "Salt Lake City, us-west3" },
    { value: "us-west4", label: "Las Vegas, us-west4" }
  ],
  AWS: [
    { value: "af-south-1", label: "Cape Town, af-south-1" },
    { value: "ap-east-1", label: "Hong Kong, ap-east-1" },
    { value: "ap-northeast-1", label: "Tokyo, ap-northeast-1" },
    { value: "ap-northeast-2", label: "Seoul, ap-northeast-2" },
    { value: "ap-northeast-3", label: "Osaka, ap-northeast-3" },
    { value: "ap-south-1", label: "Mumbai, ap-south-1" },
    { value: "ap-south-2", label: "Hyderabad, ap-south-2" },
    { value: "ap-southeast-1", label: "Singapore, ap-southeast-1" },
    { value: "ap-southeast-2", label: "Sydney, ap-southeast-2" },
    { value: "ap-southeast-3", label: "Jakarta, ap-southeast-3" },
    { value: "ap-southeast-4", label: "Melbourne, ap-southeast-4" },
    { value: "ca-central-1", label: "Canada, ca-central-1" },
    { value: "eu-central-1", label: "Frankfurt, eu-central-1" },
    { value: "eu-central-2", label: "Zurich, eu-central-2" },
    { value: "eu-north-1", label: "Stockholm, eu-north-1" },
    { value: "eu-south-1", label: "Milan, eu-south-1" },
    { value: "eu-south-2", label: "Spain, eu-south-2" },
    { value: "eu-west-1", label: "Ireland, eu-west-1" },
    { value: "eu-west-2", label: "London, eu-west-2" },
    { value: "eu-west-3", label: "Paris, eu-west-3" },
    { value: "il-central-1", label: "Tel Aviv, il-central-1" },
    { value: "me-central-1", label: "UAE, me-central-1" },
    { value: "me-south-1", label: "Bahrain, me-south-1" },
    { value: "sa-east-1", label: "Sao Paulo, sa-east-1" },
    { value: "us-east-1", label: "N. Virginia, us-east-1" },
    { value: "us-east-2", label: "Ohio, us-east-2" },
    { value: "us-west-1", label: "N. California, us-west-1" },
    { value: "us-west-2", label: "Oregon, us-west-2" }
  ],
  Azure: [
    { value: "australiacentral", label: "Australia Central, australiacentral" },
    { value: "australiaeast", label: "Australia East, australiaeast" },
    { value: "australiasoutheast", label: "Australia Southeast, australiasoutheast" },
    { value: "brazilsouth", label: "Brazil South, brazilsouth" },
    { value: "canadacentral", label: "Canada Central, canadacentral" },
    { value: "canadaeast", label: "Canada East, canadaeast" },
    { value: "centralindia", label: "Central India, centralindia" },
    { value: "centralus", label: "Central US, centralus" },
    { value: "eastasia", label: "East Asia, eastasia" },
    { value: "eastus", label: "East US, eastus" },
    { value: "eastus2", label: "East US 2, eastus2" },
    { value: "francecentral", label: "France Central, francecentral" },
    { value: "francesouth", label: "France South, francesouth" },
    { value: "germanywestcentral", label: "Germany West Central, germanywestcentral" },
    { value: "japaneast", label: "Japan East, japaneast" },
    { value: "japanwest", label: "Japan West, japanwest" },
    { value: "koreacentral", label: "Korea Central, koreacentral" },
    { value: "koreasouth", label: "Korea South, koreasouth" },
    { value: "northcentralus", label: "North Central US, northcentralus" },
    { value: "northeurope", label: "North Europe, northeurope" },
    { value: "norwayeast", label: "Norway East, norwayeast" },
    { value: "southafricanorth", label: "South Africa North, southafricanorth" },
    { value: "southcentralus", label: "South Central US, southcentralus" },
    { value: "southeastasia", label: "Southeast Asia, southeastasia" },
    { value: "southindia", label: "South India, southindia" },
    { value: "swedencentral", label: "Sweden Central, swedencentral" },
    { value: "switzerlandnorth", label: "Switzerland North, switzerlandnorth" },
    { value: "uaenorth", label: "UAE North, uaenorth" },
    { value: "uksouth", label: "UK South, uksouth" },
    { value: "ukwest", label: "UK West, ukwest" },
    { value: "westcentralus", label: "West Central US, westcentralus" },
    { value: "westeurope", label: "West Europe, westeurope" },
    { value: "westindia", label: "West India, westindia" },
    { value: "westus", label: "West US, westus" },
    { value: "westus2", label: "West US 2, westus2" },
    { value: "westus3", label: "West US 3, westus3" }
  ]
};

interface FormData {
  cloudProvider: string;
  region1: string;
  isMultiRegion: boolean;
  cloudProvider2: string;
  region2: string;
  databaseType: string;
  tenantType: string;
  reservedCapacity: string;
  avgMonthlyStorage: string;
  initialDataLoad: string;
  dataTransferRegion: string;
  upliftPercentage: string;
  writeSize: string;
  writesPerSecond: string;
  readSize: string;
  readsPerSecond: string;
  // Region 2 metrics
  writeSize2: string;
  writesPerSecond2: string;
  readSize2: string;
  readsPerSecond2: string;
}

interface CloudConfigFormProps {
  initialData?: FormData;
  onDataChange?: (data: FormData) => void;
}

export function CloudConfigForm({ initialData, onDataChange }: CloudConfigFormProps) {
  const [formData, setFormData] = useState<FormData>(initialData || {
    cloudProvider: "",
    region1: "",
    isMultiRegion: false,
    cloudProvider2: "",
    region2: "",
    databaseType: "standard",
    tenantType: "multi",
    reservedCapacity: "1",
    avgMonthlyStorage: "1000",
    initialDataLoad: "1000",
    dataTransferRegion: "csp-network",
    upliftPercentage: "0",
    writeSize: "1.024",
    writesPerSecond: "1",
    readSize: "4.096",
    readsPerSecond: "1",
    writeSize2: "1.024",
    writesPerSecond2: "0",
    readSize2: "4.096",
    readsPerSecond2: "0",
  });

  // Update form data when initialData changes (switching between sizings)
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  // Notify parent of data changes
  useEffect(() => {
    if (onDataChange) {
      onDataChange(formData);
    }
  }, [formData, onDataChange]);

  const updateField = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const availableRegions1 = useMemo(() => {
    if (!formData.cloudProvider) return [];
    return CLOUD_REGIONS[formData.cloudProvider as keyof typeof CLOUD_REGIONS] || [];
  }, [formData.cloudProvider]);

  const availableRegions2 = useMemo(() => {
    if (!formData.cloudProvider2) return [];
    return CLOUD_REGIONS[formData.cloudProvider2 as keyof typeof CLOUD_REGIONS] || [];
  }, [formData.cloudProvider2]);

  return (
    <TooltipProvider>
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* Cloud Provider & Region */}
        <Card className="bg-white/5 backdrop-blur-lg border-white/10 shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Server className="w-5 h-5 text-blue-400" />
              <CardTitle>Cloud Provider & Region</CardTitle>
            </div>
            <CardDescription>Select your cloud infrastructure settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Region 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                <h4>Primary Region</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cloud-provider">Cloud Provider</Label>
                  <Select value={formData.cloudProvider} onValueChange={(val) => {
                    updateField("cloudProvider", val);
                    updateField("region1", "");
                  }}>
                    <SelectTrigger id="cloud-provider" className="bg-white/5 border-white/10">
                      <SelectValue placeholder="Select provider" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GCP">GCP</SelectItem>
                      <SelectItem value="AWS">AWS</SelectItem>
                      <SelectItem value="Azure">Azure</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="region1">Region</Label>
                  <Select 
                    value={formData.region1} 
                    onValueChange={(val) => updateField("region1", val)}
                    disabled={!formData.cloudProvider}
                  >
                    <SelectTrigger id="region1" className="bg-white/5 border-white/10">
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableRegions1.map((region) => (
                        <SelectItem key={region.value} value={region.value}>
                          {region.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Multi-Region Toggle */}
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
              <div className="flex items-center gap-2">
                <Label htmlFor="multi-region" className="cursor-pointer">Enable Multi-Region</Label>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="w-4 h-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">Multi Region must be same cloud provider. For single region, keep this disabled.</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <Switch
                id="multi-region"
                checked={formData.isMultiRegion}
                onCheckedChange={(checked) => updateField("isMultiRegion", checked)}
              />
            </div>

            {/* Region 2 - Only visible when multi-region is enabled */}
            {formData.isMultiRegion && (
              <div className="space-y-4 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <h4>Secondary Region</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cloud-provider-2">Cloud Provider</Label>
                    <Select value={formData.cloudProvider2} onValueChange={(val) => {
                      updateField("cloudProvider2", val);
                      updateField("region2", "");
                    }}>
                      <SelectTrigger id="cloud-provider-2" className="bg-white/5 border-white/10">
                        <SelectValue placeholder="Select provider" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="GCP">GCP</SelectItem>
                        <SelectItem value="AWS">AWS</SelectItem>
                        <SelectItem value="Azure">Azure</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="region2">Region</Label>
                    <Select 
                      value={formData.region2} 
                      onValueChange={(val) => updateField("region2", val)}
                      disabled={!formData.cloudProvider2}
                    >
                      <SelectTrigger id="region2" className="bg-white/5 border-white/10">
                        <SelectValue placeholder="Select region" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableRegions2.map((region) => (
                          <SelectItem key={region.value} value={region.value}>
                            {region.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Database Type */}
        <Card className="bg-white/5 backdrop-blur-lg border-white/10 shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-purple-400" />
              <CardTitle>Database Configuration</CardTitle>
            </div>
            <CardDescription>Choose your database optimization and tenant model</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="database-type">Select Standard or Cache Optimized</Label>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="w-4 h-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">Cache Optimized - Add-On for workloads requiring local caching for low latency on reads or high level of indexing</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <Select value={formData.databaseType} onValueChange={(val) => updateField("databaseType", val)}>
                <SelectTrigger id="database-type" className="bg-white/5 border-white/10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="cache-optimized">Cache Optimized</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="tenant-type">Select Multi Tenant or Dedicated</Label>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="w-4 h-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">Multi tenant default. Dedicated is a premium</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <Select value={formData.tenantType} onValueChange={(val) => updateField("tenantType", val)}>
                <SelectTrigger id="tenant-type" className="bg-white/5 border-white/10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="multi">Multi Tenant</SelectItem>
                  <SelectItem value="dedicated">Dedicated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Storage Configuration */}
        <Card className="bg-white/5 backdrop-blur-lg border-white/10 shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-2">
              <HardDrive className="w-5 h-5 text-green-400" />
              <CardTitle>Storage & Capacity</CardTitle>
            </div>
            <CardDescription>Configure your storage requirements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reserved-capacity">Reserved Capacity Units</Label>
              <Input
                id="reserved-capacity"
                type="number"
                value={formData.reservedCapacity}
                onChange={(e) => updateField("reservedCapacity", e.target.value)}
                className="bg-white/5 border-white/10"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="avg-storage">Average Monthly Data Storage (GiB)</Label>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="w-4 h-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">Disc size occupied of 1 replica (post compression)</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <Input
                id="avg-storage"
                type="number"
                value={formData.avgMonthlyStorage}
                onChange={(e) => updateField("avgMonthlyStorage", e.target.value)}
                className="bg-white/5 border-white/10"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="initial-load">Initial Data Load (GiB)</Label>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="w-4 h-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">Initial data upload - 1 time charge based on write & size</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <Input
                id="initial-load"
                type="number"
                value={formData.initialDataLoad}
                onChange={(e) => updateField("initialDataLoad", e.target.value)}
                className="bg-white/5 border-white/10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Data Transfer */}
        <Card className="bg-white/5 backdrop-blur-lg border-white/10 shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Network className="w-5 h-5 text-cyan-400" />
              <CardTitle>Data Transfer Options</CardTitle>
            </div>
            <CardDescription>Configure network transfer settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="data-transfer">Data Transfer Within Region</Label>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="w-4 h-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">Default - CSP shared network, may add private endpoints or internet transfer at additional cost</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <Select value={formData.dataTransferRegion} onValueChange={(val) => updateField("dataTransferRegion", val)}>
                <SelectTrigger id="data-transfer" className="bg-white/5 border-white/10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="csp-network">CSP Network Only</SelectItem>
                  <SelectItem value="private-endpoints">Private Endpoints</SelectItem>
                  <SelectItem value="data-transfer-internet">Data Transfer Internet</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Data Transfer Calculations */}
        <Card className="bg-white/5 backdrop-blur-lg border-white/10 shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-orange-400" />
              <CardTitle>Data Transfer Calculations</CardTitle>
            </div>
            <CardDescription>Configure your read/write workload parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <h4>Option 1: Summary (% Uplift)</h4>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="w-4 h-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">Choose Option 1 or Option 2 but not both!</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <Badge variant="outline" className="bg-yellow-500/20 text-yellow-300 border-yellow-500/50">
                Choose Option 1 or Option 2 but not both!
              </Badge>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="uplift">% Uplift to Standard Capacity Unit Cost</Label>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="w-4 h-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">If WR Ops/second & Size unknown. Recommended placeholder - 10-15% for Same Region, 5% if private endpoints, and ~5% for Multi Region. This will be an uplift to Standard Capacity (per region).</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="uplift"
                  type="number"
                  value={formData.upliftPercentage}
                  onChange={(e) => updateField("upliftPercentage", e.target.value)}
                  className="bg-white/5 border-white/10"
                  placeholder="0%"
                />
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-4">
              <h4>Option 2: Detailed</h4>
              
              {/* Region 1 Metrics */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-muted-foreground">Region 1 Workload</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="write-size">Write Size (Average Bytes)</Label>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="max-w-xs">Default size - adjust to actual</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="write-size"
                      type="number"
                      step="0.001"
                      value={formData.writeSize}
                      onChange={(e) => updateField("writeSize", e.target.value)}
                      className="bg-white/5 border-white/10"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="writes-per-second">Writes per second - Average</Label>
                    </div>
                    <Input
                      id="writes-per-second"
                      type="number"
                      value={formData.writesPerSecond}
                      onChange={(e) => updateField("writesPerSecond", e.target.value)}
                      className="bg-white/5 border-white/10"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="read-size">Read Size (Average Bytes)</Label>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="max-w-xs">Default size - adjust to actual</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="read-size"
                      type="number"
                      step="0.001"
                      value={formData.readSize}
                      onChange={(e) => updateField("readSize", e.target.value)}
                      className="bg-white/5 border-white/10"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="reads-per-second">Reads per second - Average</Label>
                    </div>
                    <Input
                      id="reads-per-second"
                      type="number"
                      value={formData.readsPerSecond}
                      onChange={(e) => updateField("readsPerSecond", e.target.value)}
                      className="bg-white/5 border-white/10"
                    />
                  </div>
                </div>
              </div>

              {/* Region 2 Metrics - Only visible when multi-region is enabled */}
              {formData.isMultiRegion && (
                <div className="space-y-4 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-purple-400" />
                    <span className="text-sm text-muted-foreground">Region 2 Workload</span>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="w-4 h-4 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">If single region, leave Region 2 Write/Read volumes as 0</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="write-size-2">Write Size (Average Bytes)</Label>
                      <Input
                        id="write-size-2"
                        type="number"
                        step="0.001"
                        value={formData.writeSize2}
                        onChange={(e) => updateField("writeSize2", e.target.value)}
                        className="bg-white/5 border-white/10"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="writes-per-second-2">Writes per second - Average</Label>
                      <Input
                        id="writes-per-second-2"
                        type="number"
                        value={formData.writesPerSecond2}
                        onChange={(e) => updateField("writesPerSecond2", e.target.value)}
                        className="bg-white/5 border-white/10"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="read-size-2">Read Size (Average Bytes)</Label>
                      <Input
                        id="read-size-2"
                        type="number"
                        step="0.001"
                        value={formData.readSize2}
                        onChange={(e) => updateField("readSize2", e.target.value)}
                        className="bg-white/5 border-white/10"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reads-per-second-2">Reads per second - Average</Label>
                      <Input
                        id="reads-per-second-2"
                        type="number"
                        value={formData.readsPerSecond2}
                        onChange={(e) => updateField("readsPerSecond2", e.target.value)}
                        className="bg-white/5 border-white/10"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  );
}
