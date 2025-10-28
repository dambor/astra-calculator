import { useState, useEffect } from "react";
import { CloudConfigForm } from "./components/CloudConfigForm";
import { SizingsSidebar, Sizing } from "./components/SizingsSidebar";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

// Default form data for new sizings
const getDefaultFormData = () => ({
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

export default function App() {
  const [sizings, setSizings] = useState<Sizing[]>([]);
  const [activeSizingId, setActiveSizingId] = useState<string | null>(null);
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);

  // Load sizings from localStorage on mount
  useEffect(() => {
    const savedSizings = localStorage.getItem("cloudSizings");
    const savedActiveId = localStorage.getItem("activeSizingId");
    
    if (savedSizings) {
      const parsed = JSON.parse(savedSizings);
      // Convert date strings back to Date objects
      const sizingsWithDates = parsed.map((s: any) => ({
        ...s,
        createdAt: new Date(s.createdAt)
      }));
      setSizings(sizingsWithDates);
      
      if (savedActiveId && sizingsWithDates.find((s: Sizing) => s.id === savedActiveId)) {
        setActiveSizingId(savedActiveId);
      } else if (sizingsWithDates.length > 0) {
        setActiveSizingId(sizingsWithDates[0].id);
      }
    } else {
      // Create a default sizing if none exists
      const defaultSizing: Sizing = {
        id: crypto.randomUUID(),
        name: "Default Sizing",
        createdAt: new Date(),
        data: getDefaultFormData(),
      };
      setSizings([defaultSizing]);
      setActiveSizingId(defaultSizing.id);
    }
  }, []);

  // Save sizings to localStorage whenever they change
  useEffect(() => {
    if (sizings.length > 0) {
      localStorage.setItem("cloudSizings", JSON.stringify(sizings));
    }
  }, [sizings]);

  // Save active sizing ID to localStorage
  useEffect(() => {
    if (activeSizingId) {
      localStorage.setItem("activeSizingId", activeSizingId);
    }
  }, [activeSizingId]);

  const handleCreateSizing = (name: string) => {
    const newSizing: Sizing = {
      id: crypto.randomUUID(),
      name,
      createdAt: new Date(),
      data: getDefaultFormData(),
    };
    setSizings((prev) => [...prev, newSizing]);
    setActiveSizingId(newSizing.id);
  };

  const handleDeleteSizing = (id: string) => {
    setSizings((prev) => {
      const filtered = prev.filter((s) => s.id !== id);
      
      // If we deleted the active sizing, select the first one
      if (id === activeSizingId && filtered.length > 0) {
        setActiveSizingId(filtered[0].id);
      } else if (filtered.length === 0) {
        setActiveSizingId(null);
      }
      
      return filtered;
    });
  };

  const handleRenameSizing = (id: string, name: string) => {
    setSizings((prev) =>
      prev.map((s) => (s.id === id ? { ...s, name } : s))
    );
  };

  const handleFormDataChange = (data: any) => {
    if (!activeSizingId) return;
    
    setSizings((prev) =>
      prev.map((s) => (s.id === activeSizingId ? { ...s, data } : s))
    );
  };

  const activeSizing = sizings.find((s) => s.id === activeSizingId);

  return (
    <div className="dark h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 relative overflow-hidden flex">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Grid overlay */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Sidebar */}
      <div 
        className="relative z-10"
        onMouseEnter={() => setIsSidebarHovered(true)}
        onMouseLeave={() => setIsSidebarHovered(false)}
      >
        <SizingsSidebar
          sizings={sizings}
          activeSizingId={activeSizingId}
          onSelectSizing={setActiveSizingId}
          onCreateSizing={handleCreateSizing}
          onDeleteSizing={handleDeleteSizing}
          onRenameSizing={handleRenameSizing}
          isExpanded={isSidebarHovered}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 overflow-auto">
        <div className="container mx-auto px-4 py-12">
          {activeSizing ? (
            <>
              {/* Header */}
              <motion.div
                key={activeSizing.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <div className="inline-flex items-center gap-2 mb-4">
                  <Sparkles className="w-8 h-8 text-blue-400" />
                  <h1 className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    {activeSizing.name}
                  </h1>
                </div>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Configure your cloud infrastructure with our advanced setup wizard. 
                  Define your database, storage, and network requirements with precision.
                </p>
              </motion.div>

              {/* Form */}
              <motion.div
                key={`form-${activeSizing.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <CloudConfigForm
                  initialData={activeSizing.data}
                  onDataChange={handleFormDataChange}
                />
              </motion.div>

              {/* Footer info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-12 text-center text-sm text-muted-foreground"
              >
                <p>All configurations are saved automatically. Need help? Check our documentation.</p>
              </motion.div>
            </>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <Sparkles className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <h2 className="mb-2">No Sizing Selected</h2>
                <p>Create a new sizing to get started</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
