"use client";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function BlogPostPage() {
  return (
    <div>
      <h1 className="font-bold text-4xl">Blog Post Page</h1>

      <div className="mt-8">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Open Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Blog Action</DialogTitle>
              <DialogDescription>
                Perform an action on this blog post.
              </DialogDescription>
            </DialogHeader>

            <div className="py-4">
              <p className="text-sm">Dialog content goes here...</p>
            </div>

            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button>Confirm</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
