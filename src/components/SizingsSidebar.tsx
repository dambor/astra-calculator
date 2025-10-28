import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { ScrollArea } from "./ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Plus, FileText, Trash2, Edit2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface Sizing {
  id: string;
  name: string;
  createdAt: Date;
  data: any;
}

interface SizingsSidebarProps {
  sizings: Sizing[];
  activeSizingId: string | null;
  onSelectSizing: (id: string) => void;
  onCreateSizing: (name: string) => void;
  onDeleteSizing: (id: string) => void;
  onRenameSizing: (id: string, name: string) => void;
  isExpanded: boolean;
}

export function SizingsSidebar({
  sizings,
  activeSizingId,
  onSelectSizing,
  onCreateSizing,
  onDeleteSizing,
  onRenameSizing,
  isExpanded,
}: SizingsSidebarProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isRenameDialogOpen, setIsRenameDialogOpen] = useState(false);
  const [newSizingName, setNewSizingName] = useState("");
  const [renameSizingId, setRenameSizingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");

  const handleCreateSizing = () => {
    if (newSizingName.trim()) {
      onCreateSizing(newSizingName.trim());
      setNewSizingName("");
      setIsCreateDialogOpen(false);
    }
  };

  const handleRename = () => {
    if (renameSizingId && renameValue.trim()) {
      onRenameSizing(renameSizingId, renameValue.trim());
      setRenameSizingId(null);
      setRenameValue("");
      setIsRenameDialogOpen(false);
    }
  };

  const openRenameDialog = (sizing: Sizing) => {
    setRenameSizingId(sizing.id);
    setRenameValue(sizing.name);
    setIsRenameDialogOpen(true);
  };

  return (
    <>
      <motion.div 
        className="h-full bg-white/5 backdrop-blur-lg border-r border-white/10 flex flex-col overflow-hidden"
        initial={false}
        animate={{ 
          width: isExpanded ? 320 : 60,
        }}
        transition={{ 
          duration: 0.3,
          ease: "easeInOut"
        }}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex-shrink-0">
          <motion.div
            initial={false}
            animate={{
              opacity: isExpanded ? 1 : 0,
              height: isExpanded ? "auto" : 0,
            }}
            transition={{ duration: 0.2 }}
            style={{ overflow: "hidden" }}
          >
            <h2 className="mb-4 whitespace-nowrap">Customer Sizings</h2>
            <Button
              onClick={() => setIsCreateDialogOpen(true)}
              className="w-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/50 whitespace-nowrap"
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Sizing
            </Button>
          </motion.div>
          
          {!isExpanded && (
            <motion.div
              initial={false}
              animate={{ opacity: isExpanded ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              className="flex justify-center"
            >
              <FileText className="w-6 h-6 text-blue-400" />
            </motion.div>
          )}
        </div>

        {/* Sizings List */}
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-2">
            {isExpanded ? (
              <AnimatePresence mode="popLayout">
                {sizings.map((sizing) => (
                  <motion.div
                    key={sizing.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div
                      className={`
                        group relative p-4 rounded-lg border transition-all cursor-pointer
                        ${
                          activeSizingId === sizing.id
                            ? "bg-blue-500/20 border-blue-500/50 shadow-lg shadow-blue-500/20"
                            : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                        }
                      `}
                      onClick={() => onSelectSizing(sizing.id)}
                    >
                      <div className="flex items-start gap-3">
                        <FileText className="w-5 h-5 mt-0.5 text-blue-400 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h4 className="truncate mb-1">{sizing.name}</h4>
                          <p className="text-xs text-muted-foreground">
                            {sizing.createdAt.toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 bg-white/10 hover:bg-white/20"
                          onClick={(e) => {
                            e.stopPropagation();
                            openRenameDialog(sizing);
                          }}
                        >
                          <Edit2 className="w-3 h-3" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 bg-red-500/20 hover:bg-red-500/30 text-red-300"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (confirm(`Delete "${sizing.name}"?`)) {
                              onDeleteSizing(sizing.id);
                            }
                          }}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            ) : (
              <div className="space-y-2">
                {sizings.map((sizing) => (
                  <div
                    key={sizing.id}
                    className={`
                      p-2 rounded-lg border transition-all cursor-pointer flex justify-center
                      ${
                        activeSizingId === sizing.id
                          ? "bg-blue-500/20 border-blue-500/50"
                          : "bg-white/5 border-white/10 hover:bg-white/10"
                      }
                    `}
                    onClick={() => onSelectSizing(sizing.id)}
                  >
                    <FileText className="w-5 h-5 text-blue-400" />
                  </div>
                ))}
              </div>
            )}

            {sizings.length === 0 && isExpanded && (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm">No sizings yet</p>
                <p className="text-xs mt-1">Click "New Sizing" to get started</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </motion.div>

      {/* Create Sizing Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="bg-slate-900 border-white/10">
          <DialogHeader>
            <DialogTitle>Create New Sizing</DialogTitle>
            <DialogDescription>
              Enter a name for your customer sizing configuration.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="sizing-name">Sizing Name</Label>
              <Input
                id="sizing-name"
                placeholder="e.g., Enterprise Customer A"
                value={newSizingName}
                onChange={(e) => setNewSizingName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleCreateSizing();
                  }
                }}
                className="bg-white/5 border-white/10"
                autoFocus
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsCreateDialogOpen(false);
                setNewSizingName("");
              }}
              className="bg-white/5 border-white/10"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateSizing}
              disabled={!newSizingName.trim()}
              className="bg-blue-500 hover:bg-blue-600"
            >
              Create Sizing
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Rename Sizing Dialog */}
      <Dialog open={isRenameDialogOpen} onOpenChange={setIsRenameDialogOpen}>
        <DialogContent className="bg-slate-900 border-white/10">
          <DialogHeader>
            <DialogTitle>Rename Sizing</DialogTitle>
            <DialogDescription>
              Enter a new name for this sizing configuration.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="rename-sizing">Sizing Name</Label>
              <Input
                id="rename-sizing"
                placeholder="Enter new name"
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleRename();
                  }
                }}
                className="bg-white/5 border-white/10"
                autoFocus
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsRenameDialogOpen(false);
                setRenameSizingId(null);
                setRenameValue("");
              }}
              className="bg-white/5 border-white/10"
            >
              Cancel
            </Button>
            <Button
              onClick={handleRename}
              disabled={!renameValue.trim()}
              className="bg-blue-500 hover:bg-blue-600"
            >
              Rename
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
