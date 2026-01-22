'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Attendee } from '@/lib/types';
import { Skeleton } from './ui/skeleton';
import { Timestamp } from 'firebase/firestore';

type SortKey = keyof Attendee;

const FormattedDate = ({ date }: { date: Date | string | Timestamp }) => {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Skeleton className="h-4 w-[160px]" />;
  }

  const dateObj = date instanceof Timestamp ? date.toDate() : new Date(date);

  return <>{dateObj.toLocaleString()}</>;
};


export function AttendeesTable({ attendees }: { attendees: Attendee[] }) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [sortConfig, setSortConfig] = React.useState<{
    key: SortKey;
    direction: 'ascending' | 'descending';
  } | null>({ key: 'registeredAt', direction: 'descending' });

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const requestSort = (key: SortKey) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === 'ascending'
    ) {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const sortedAndFilteredAttendees = React.useMemo(() => {
    let sortableItems = [...attendees];
    if (searchQuery) {
      sortableItems = sortableItems.filter((item) =>
        Object.values(item).some((value) =>
          String(value).toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        
        // Handle Timestamp objects for sorting
        const aTime = aValue instanceof Timestamp ? aValue.toMillis() : new Date(aValue as any).getTime();
        const bTime = bValue instanceof Timestamp ? bValue.toMillis() : new Date(bValue as any).getTime();

        if (sortConfig.key === 'registeredAt') {
          return sortConfig.direction === 'ascending' ? aTime - bTime : bTime - aTime;
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [attendees, searchQuery, sortConfig]);

  const getSortIndicator = (key: SortKey) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ArrowUpDown className="ml-2 h-4 w-4 text-muted-foreground/50" />;
    }
    return sortConfig.direction === 'ascending' ? '▲' : '▼';
  };
  
  const SortableHeader = ({ sortKey, label, className }: { sortKey: SortKey, label: string, className?: string }) => (
    <TableHead className={className}>
      <Button variant="ghost" onClick={() => requestSort(sortKey)} className="px-2">
        {label}
        <span className='ml-2 w-4'>{getSortIndicator(sortKey)}</span>
      </Button>
    </TableHead>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="sr-only">Attendees</CardTitle>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search attendees..."
            className="pl-8"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <SortableHeader sortKey="name" label="Name" />
                <SortableHeader sortKey="gender" label="Gender" className="hidden lg:table-cell" />
                <SortableHeader sortKey="age" label="Age" className="hidden lg:table-cell" />
                <SortableHeader sortKey="area" label="Area" className="hidden sm:table-cell" />
                <TableHead>Contact</TableHead>
                <SortableHeader sortKey="designation" label="Designation" className="hidden md:table-cell" />
                <SortableHeader sortKey="registeredAt" label="Registered" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedAndFilteredAttendees.length > 0 ? (
                sortedAndFilteredAttendees.map((attendee) => (
                  <TableRow key={attendee.id}>
                    <TableCell className="font-medium">{attendee.name}</TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <Badge variant={attendee.gender === 'Female' ? 'secondary' : 'outline'}>
                        {attendee.gender}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">{attendee.age}</TableCell>
                    <TableCell className="hidden sm:table-cell">{attendee.area}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-sm break-all">{attendee.email}</span>
                        <span className="text-xs text-muted-foreground">{attendee.phone}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{attendee.designation}</TableCell>
                    <TableCell>
                      <FormattedDate date={attendee.registeredAt} />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center">
                    No attendees found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
