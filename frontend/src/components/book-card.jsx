"use client"

import { Book, Bookmark, Info, History } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function BookCard({ book, onAction, className }) {
  const isAvailable = book.available_qty > 0;
  const isWithMe = book.isWithMe;

  return (
    <Card className={cn("w-full border-2 transition-all hover:border-primary/50", className)}>
      <CardHeader className="pb-4">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Book className="size-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold leading-tight line-clamp-2">{book.title}</h3>
            <Badge variant="outline" className="mt-2 text-xs">
              ID: {book.id}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 py-2 text-center">
        <div className="flex flex-col items-center gap-2 text-sm">
          {isWithMe ? (
            <div className="flex items-center gap-1.5 font-semibold text-blue-600">
              <History className="size-4" />
              <span>Você está com este livro</span>
            </div>
          ) : isAvailable ? (
            <div className="flex items-center gap-1.5 font-semibold text-green-600">
              <Bookmark className="size-4" />
              <span>{book.available_qty} disponíveis</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 font-semibold text-destructive">
              <Info className="size-4" />
              <span>Indisponível</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-4">
        {isWithMe ? (
          <Button 
            className="w-full bg-blue-600 hover:bg-blue-700" 
            onClick={() => onAction(book.id, "return")}
          >
            Devolver
          </Button>
        ) : isAvailable ? (
          <Button 
            className="w-full" 
            onClick={() => onAction(book.id, "borrow")}
          >
            Pegar Emprestado
          </Button>
        ) : (
          <Button disabled className="w-full">
            Indisponível
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}