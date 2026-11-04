"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getDistricts,
  getMunicipalities,
  getDistrictByMunicipality,
} from "@manavkhadka0/nepal-address";
import {
  LEVEL_COMPLETED_CHOICES,
  JOB_STATUS_CHOICES,
  CERTIFYING_AGENCY_CHOICES,
  type LevelCompleted,
  type JobStatus,
  type CertifyingAgency,
} from "@/types/graduate-roster";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Calendar } from "@/components/ui/calendar";
import { Check, ChevronsUpDown, CalendarIcon } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RosterFiltersProps {
  tradeStream: string;
  onTradeStreamChange: (value: string) => void;
  level: LevelCompleted | "";
  onLevelChange: (value: LevelCompleted | "") => void;
  passedYearMin: string;
  onPassedYearMinChange: (value: string) => void;
  passedYearMax: string;
  onPassedYearMaxChange: (value: string) => void;
  district: string;
  onDistrictChange: (value: string) => void;
  municipality: string;
  onMunicipalityChange: (value: string) => void;
  status: JobStatus | "";
  onStatusChange: (value: JobStatus | "") => void;
  certifyingAgency: CertifyingAgency | "";
  onCertifyingAgencyChange: (value: CertifyingAgency | "") => void;
  institutionName: string;
  onInstitutionNameChange: (value: string) => void;
}

export function RosterFilters({
  tradeStream,
  onTradeStreamChange,
  level,
  onLevelChange,
  passedYearMin,
  onPassedYearMinChange,
  passedYearMax,
  onPassedYearMaxChange,
  district,
  onDistrictChange,
  municipality,
  onMunicipalityChange,
  status,
  onStatusChange,
  certifyingAgency,
  onCertifyingAgencyChange,
  institutionName,
  onInstitutionNameChange,
}: RosterFiltersProps) {
  const [districtOpen, setDistrictOpen] = useState(false);
  const [municipalityOpen, setMunicipalityOpen] = useState(false);

  const allDistricts = useMemo(() => {
    return getDistricts().sort();
  }, []);

  const availableMunicipalities = useMemo(() => {
    if (district) {
      return getMunicipalities(district).sort();
    }
    return getMunicipalities().sort();
  }, [district]);

  // When district changes, if the selected municipality does not belong to that district, reset it
  useEffect(() => {
    if (district && municipality) {
      const validMunicipalities = getMunicipalities(district);
      if (!validMunicipalities.includes(municipality)) {
        onMunicipalityChange("");
      }
    }
  }, [district, municipality, onMunicipalityChange]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label className="text-xs font-semibold text-slate-600">
          Trade / Stream
        </Label>
        <Input
          value={tradeStream}
          onChange={(e) => onTradeStreamChange(e.target.value)}
          placeholder="e.g. Electrical, Plumbing"
          className="h-8 text-sm"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-xs font-semibold text-slate-600">Level</Label>
        <Select
          value={level}
          onValueChange={(v) =>
            onLevelChange(
              (v === "all" ? "" : v) as LevelCompleted | "",
            )
          }
        >
          <SelectTrigger className="h-8 text-sm">
            <SelectValue placeholder="Any level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any level</SelectItem>
            {LEVEL_COMPLETED_CHOICES.map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col gap-1.5">
          <Label className="text-xs font-semibold text-slate-600">
            Passed year (min)
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "h-8 text-sm justify-start text-left font-normal",
                  !passedYearMin && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {passedYearMin || "From"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={
                  passedYearMin
                    ? new Date(parseInt(passedYearMin), 0, 1)
                    : undefined
                }
                onSelect={(date) => {
                  if (date) {
                    onPassedYearMinChange(date.getFullYear().toString());
                  } else {
                    onPassedYearMinChange("");
                  }
                }}
                disabled={(date) =>
                  date > new Date() || date < new Date("1900-01-01")
                }
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label className="text-xs font-semibold text-slate-600">
            Passed year (max)
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "h-8 text-sm justify-start text-left font-normal",
                  !passedYearMax && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {passedYearMax || "To"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={
                  passedYearMax
                    ? new Date(parseInt(passedYearMax), 0, 1)
                    : undefined
                }
                onSelect={(date) => {
                  if (date) {
                    onPassedYearMaxChange(date.getFullYear().toString());
                  } else {
                    onPassedYearMaxChange("");
                  }
                }}
                disabled={(date) =>
                  date > new Date() || date < new Date("1900-01-01")
                }
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-xs font-semibold text-slate-600">
          District
        </Label>
        <Popover open={districtOpen} onOpenChange={setDistrictOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "h-8 text-sm justify-between font-normal capitalize",
                !district && "text-muted-foreground"
              )}
            >
              <span className="truncate">{district || "Any district"}</span>
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
            <Command>
              <CommandInput placeholder="Search district..." />
              <CommandList>
                <CommandEmpty>No district found.</CommandEmpty>
                <CommandGroup>
                  <CommandItem
                    value="Any district"
                    onSelect={() => {
                      onDistrictChange("");
                      setDistrictOpen(false);
                    }}
                  >
                    <span>Any district</span>
                    <Check
                      className={cn(
                        "ml-auto h-4 w-4 shrink-0",
                        !district ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                  {allDistricts.map((d) => (
                    <CommandItem
                      key={d}
                      value={d}
                      className="capitalize"
                      onSelect={() => {
                        onDistrictChange(d);
                        setDistrictOpen(false);
                      }}
                    >
                      <span className="truncate">{d}</span>
                      <Check
                        className={cn(
                          "ml-auto h-4 w-4 shrink-0",
                          district === d ? "opacity-100" : "opacity-0"
                        )}
                      />
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-semibold text-slate-600">
            Municipality
          </Label>
          {district && (
            <span className="text-[10px] text-muted-foreground capitalize">
              in {district}
            </span>
          )}
        </div>
        <Popover open={municipalityOpen} onOpenChange={setMunicipalityOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "h-8 text-sm justify-between font-normal capitalize",
                !municipality && "text-muted-foreground"
              )}
            >
              <span className="truncate">{municipality || "Any municipality"}</span>
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
            <Command>
              <CommandInput
                placeholder={
                  district
                    ? `Search ${district} municipality...`
                    : "Search municipality..."
                }
              />
              <CommandList>
                <CommandEmpty>No municipality found.</CommandEmpty>
                <CommandGroup>
                  <CommandItem
                    value="Any municipality"
                    onSelect={() => {
                      onMunicipalityChange("");
                      setMunicipalityOpen(false);
                    }}
                  >
                    <span>Any municipality</span>
                    <Check
                      className={cn(
                        "ml-auto h-4 w-4 shrink-0",
                        !municipality ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                  {availableMunicipalities.map((m) => (
                    <CommandItem
                      key={m}
                      value={m}
                      className="capitalize"
                      onSelect={() => {
                        onMunicipalityChange(m);
                        setMunicipalityOpen(false);
                        if (m && !district) {
                          const parentDistrict = getDistrictByMunicipality(m);
                          if (parentDistrict) {
                            onDistrictChange(parentDistrict);
                          }
                        }
                      }}
                    >
                      <span className="truncate">{m}</span>
                      <Check
                        className={cn(
                          "ml-auto h-4 w-4 shrink-0",
                          municipality === m ? "opacity-100" : "opacity-0"
                        )}
                      />
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-xs font-semibold text-slate-600">Status</Label>
        <Select
          value={status}
          onValueChange={(v) =>
            onStatusChange((v === "all" ? "" : v) as JobStatus | "")
          }
        >
          <SelectTrigger className="h-8 text-sm">
            <SelectValue placeholder="Any status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any status</SelectItem>
            {JOB_STATUS_CHOICES.map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-xs font-semibold text-slate-600">
          Certifying agency
        </Label>
        <Select
          value={certifyingAgency}
          onValueChange={(v) =>
            onCertifyingAgencyChange(
              (v === "all" ? "" : v) as CertifyingAgency | "",
            )
          }
        >
          <SelectTrigger className="h-8 text-sm">
            <SelectValue placeholder="Any agency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any agency</SelectItem>
            {CERTIFYING_AGENCY_CHOICES.map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-xs font-semibold text-slate-600">
          Institution name
        </Label>
        <Input
          value={institutionName}
          onChange={(e) => onInstitutionNameChange(e.target.value)}
          placeholder="Search institution"
          className="h-8 text-sm"
        />
      </div>
    </div>
  );
}

