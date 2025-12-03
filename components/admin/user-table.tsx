"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Shield, Trash2, UserX, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import type { User as UserType } from "@/types/user"

interface UserTableProps {
  users: UserType[]
  onDeleteUser: (userId: string) => Promise<void>
  onToggleAdmin: (userId: string, makeAdmin: boolean) => Promise<void>
}

export default function UserTable({ users, onDeleteUser, onToggleAdmin }: UserTableProps) {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUser, setSelectedUser] = useState<UserType | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isAdminDialogOpen, setIsAdminDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleDeleteUser = async () => {
    if (!selectedUser) return

    setIsLoading(true)
    try {
      await onDeleteUser(selectedUser.id)
      setIsDeleteDialogOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Error deleting user:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleAdmin = async () => {
    if (!selectedUser) return

    setIsLoading(true)
    try {
      const makeAdmin = selectedUser.role !== "admin"
      await onToggleAdmin(selectedUser.id, makeAdmin)
      setIsAdminDialogOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Error toggling admin status:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Users</h2>
        <div className="w-64">
          <Input
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-black/50 border-wardens-gold/30 text-white"
          />
        </div>
      </div>

      <div className="rounded-md border border-wardens-gold/20 overflow-hidden">
        <Table>
          <TableHeader className="bg-black/50">
            <TableRow className="hover:bg-black/50 border-wardens-gold/20">
              <TableHead className="text-wardens-gold">Name</TableHead>
              <TableHead className="text-wardens-gold">Email</TableHead>
              <TableHead className="text-wardens-gold">Role</TableHead>
              <TableHead className="text-wardens-gold">Joined</TableHead>
              <TableHead className="text-wardens-gold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow className="hover:bg-black/50 border-wardens-gold/20">
                <TableCell colSpan={5} className="text-center text-gray-400 py-8">
                  No users found
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => (
                <TableRow key={user.id} className="hover:bg-black/50 border-wardens-gold/20">
                  <TableCell className="font-medium text-white">{user.name}</TableCell>
                  <TableCell className="text-gray-300">{user.email}</TableCell>
                  <TableCell>
                    {user.role === "admin" ? (
                      <Badge className="bg-wardens-gold text-black">Admin</Badge>
                    ) : (
                      <Badge className="bg-gray-700 text-white">User</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-gray-300">{new Date(user.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0 border-wardens-gold/30 text-wardens-gold hover:bg-wardens-gold/10"
                        onClick={() => {
                          setSelectedUser(user)
                          setIsAdminDialogOpen(true)
                        }}
                      >
                        {user.role === "admin" ? <UserX className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0 border-red-500/30 text-red-500 hover:bg-red-500/10"
                        onClick={() => {
                          setSelectedUser(user)
                          setIsDeleteDialogOpen(true)
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Delete User Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="bg-black border border-red-500/50">
          <DialogHeader>
            <DialogTitle className="text-red-500">Delete User</DialogTitle>
            <DialogDescription className="text-gray-400">
              This action cannot be undone. This will permanently delete the user account and all associated data.
            </DialogDescription>
          </DialogHeader>

          {selectedUser && (
            <div className="py-4">
              <p className="text-white">
                Are you sure you want to delete the account for <span className="font-bold">{selectedUser.name}</span> (
                {selectedUser.email})?
              </p>
            </div>
          )}

          <DialogFooter>
            <Button variant="ghost" onClick={() => setIsDeleteDialogOpen(false)} className="text-gray-300">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteUser} disabled={isLoading}>
              {isLoading ? "Deleting..." : "Delete User"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Toggle Admin Dialog */}
      <Dialog open={isAdminDialogOpen} onOpenChange={setIsAdminDialogOpen}>
        <DialogContent className="bg-black border border-wardens-gold/50">
          <DialogHeader>
            <DialogTitle className="text-wardens-gold">
              {selectedUser?.role === "admin" ? "Remove Admin Rights" : "Grant Admin Rights"}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              {selectedUser?.role === "admin"
                ? "This will remove administrator privileges from this user."
                : "This will grant administrator privileges to this user."}
            </DialogDescription>
          </DialogHeader>

          {selectedUser && (
            <div className="py-4">
              <p className="text-white">
                {selectedUser.role === "admin"
                  ? `Are you sure you want to remove admin rights from ${selectedUser.name}?`
                  : `Are you sure you want to make ${selectedUser.name} an admin?`}
              </p>
            </div>
          )}

          <DialogFooter>
            <Button variant="ghost" onClick={() => setIsAdminDialogOpen(false)} className="text-gray-300">
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={handleToggleAdmin}
              disabled={isLoading}
              className="bg-wardens-gold hover:bg-wardens-gold/90 text-black"
            >
              {isLoading ? (
                "Processing..."
              ) : (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Confirm
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
