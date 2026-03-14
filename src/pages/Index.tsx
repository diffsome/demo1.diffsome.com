import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useBoards } from "@/core/hooks/useBoards";
import { usePosts } from "@/core/hooks/usePosts";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, X, PenSquare, MessageSquare, Megaphone, HelpCircle, Users } from "lucide-react";
import { useAuth } from "@/core/providers/AuthProvider";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useThemeComponents } from "@/core/providers/ThemeProvider";

const boardIcons: Record<string, React.ReactNode> = {
  announcements: <Megaphone className="w-5 h-5" />,
  general: <Users className="w-5 h-5" />,
  qna: <HelpCircle className="w-5 h-5" />,
};

const Index = () => {
  const themeComponents = useThemeComponents();
  const { Header, Footer, PostList, LoadingState, ErrorState, EmptyState } = themeComponents;

  // If theme provides a full HomePage, render it instead
  if (themeComponents.HomePage) {
    return <themeComponents.HomePage />;
  }
  const { isAuthenticated } = useAuth();
  const [selectedBoard, setSelectedBoard] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const { data: boardsData, isLoading: boardsLoading } = useBoards();
  const boards = boardsData?.data ?? [];

  // Set default board when boards are loaded
  useEffect(() => {
    if (boards.length > 0 && !selectedBoard) {
      setSelectedBoard(boards[0].slug);
    }
  }, [boards, selectedBoard]);

  const { data, isLoading, isError, error, refetch } = usePosts({
    boardSlug: selectedBoard,
    page: currentPage,
    search: searchQuery || undefined,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearchInput("");
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handleBoardChange = (boardSlug: string) => {
    setSelectedBoard(boardSlug);
    setCurrentPage(1);
    setSearchQuery("");
    setSearchInput("");
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPagination = () => {
    if (!data?.meta || data.meta.last_page <= 1) return null;

    const { current_page, last_page } = data.meta;
    const pages: (number | "ellipsis")[] = [];

    pages.push(1);

    if (current_page > 3) {
      pages.push("ellipsis");
    }

    for (let i = Math.max(2, current_page - 1); i <= Math.min(last_page - 1, current_page + 1); i++) {
      if (!pages.includes(i)) {
        pages.push(i);
      }
    }

    if (current_page < last_page - 2) {
      pages.push("ellipsis");
    }

    if (last_page > 1 && !pages.includes(last_page)) {
      pages.push(last_page);
    }

    return (
      <Pagination className="mt-8">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() => current_page > 1 && handlePageChange(current_page - 1)}
              className={current_page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
            />
          </PaginationItem>

          {pages.map((page, index) =>
            page === "ellipsis" ? (
              <PaginationItem key={`ellipsis-${index}`}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={page}>
                <PaginationLink
                  onClick={() => handlePageChange(page)}
                  isActive={page === current_page}
                  className="cursor-pointer"
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            )
          )}

          <PaginationItem>
            <PaginationNext
              onClick={() => current_page < last_page && handlePageChange(current_page + 1)}
              className={current_page === last_page ? "pointer-events-none opacity-50" : "cursor-pointer"}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  };

  const currentBoard = boards.find(b => b.slug === selectedBoard);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 max-w-6xl mx-auto px-4 py-12 w-full">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold gradient-text mb-4">Community</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Share your thoughts, ask questions, and connect with others
          </p>
        </div>

        {boardsLoading ? (
          <LoadingState />
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar - Board List */}
            <aside className="lg:w-72 flex-shrink-0">
              <Card className="sticky top-24">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    Boards
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {boards.map((board) => (
                    <button
                      key={board.slug}
                      onClick={() => handleBoardChange(board.slug)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                        selectedBoard === board.slug
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "hover:bg-muted"
                      }`}
                    >
                      <span className={selectedBoard === board.slug ? "text-primary-foreground" : "text-primary"}>
                        {boardIcons[board.slug] || <MessageSquare className="w-5 h-5" />}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{board.name}</p>
                        {board.description && (
                          <p className={`text-xs truncate ${
                            selectedBoard === board.slug ? "text-primary-foreground/70" : "text-muted-foreground"
                          }`}>
                            {board.description}
                          </p>
                        )}
                      </div>
                    </button>
                  ))}

                  <div className="pt-4">
                    <Button asChild className="w-full gradient-primary">
                      <Link to={isAuthenticated ? `/boards/${selectedBoard}/write` : "/login"}>
                        <PenSquare className="w-4 h-4 mr-2" />
                        Write Post
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </aside>

            {/* Main Content */}
            <main className="flex-1">
              {/* Board Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                    {boardIcons[selectedBoard] || <MessageSquare className="w-6 h-6" />}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">
                      {currentBoard?.name || "Board"}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {data?.meta?.total ?? 0} posts
                    </p>
                  </div>
                </div>

                {/* Search */}
                <form onSubmit={handleSearch} className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="pl-9 pr-8 h-9 text-sm"
                  />
                  {searchInput && (
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </form>
              </div>

              {searchQuery && (
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary" className="gap-1">
                    Search: "{searchQuery}"
                    <X
                      className="w-3 h-3 ml-1 cursor-pointer"
                      onClick={handleClearSearch}
                    />
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {data?.meta?.total ?? 0} results
                  </span>
                </div>
              )}

              {isLoading && <LoadingState />}

              {isError && (
                <ErrorState
                  message={error?.message || "An error occurred."}
                  onRetry={() => refetch()}
                />
              )}

              {data && data.data.length === 0 && (
                <Card className="border-dashed">
                  <CardContent className="py-16 text-center">
                    <MessageSquare className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No posts yet</h3>
                    <p className="text-muted-foreground mb-6">Be the first to share something!</p>
                    <Button asChild>
                      <Link to={isAuthenticated ? `/boards/${selectedBoard}/write` : "/login"}>
                        <PenSquare className="w-4 h-4 mr-2" />
                        Write First Post
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )}

              {data && data.data.length > 0 && (
                <>
                  <PostList posts={data.data} />
                  {renderPagination()}
                </>
              )}
            </main>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Index;
