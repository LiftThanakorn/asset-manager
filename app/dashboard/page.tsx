import { supabase } from '@/lib/supabaseClient';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function Dashboard() {
  const { data: assets } = await supabase
    .from('assets')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">แดชบอร์ดทรัพย์สิน</h1>
        <Link href="/dashboard/add">
          <Button>เพิ่มทรัพย์สิน</Button>
        </Link>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ชื่อ</TableHead>
              <TableHead>มูลค่า</TableHead>
              <TableHead>สถานะ</TableHead>
              <TableHead>ประกันหมด</TableHead>
              <TableHead className="text-right">การดำเนินการ</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {assets?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                  ยังไม่มีทรัพย์สิน
                </TableCell>
              </TableRow>
            ) : (
              assets?.map((asset) => (
                <TableRow key={asset.id}>
                  <TableCell className="font-medium">{asset.name}</TableCell>
                  <TableCell>{asset.value?.toLocaleString() || '-'}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      asset.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {asset.status}
                    </span>
                  </TableCell>
                  <TableCell>{asset.insurance_expiry || '-'}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="ghost">แก้ไข</Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}