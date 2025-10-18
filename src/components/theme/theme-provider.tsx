import { ThemeProvider as BaseThemeProvider } from "next-themes";

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <BaseThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      themes={["light", "dark"]}
    >
      {children}
    </BaseThemeProvider>
  );
};

export { ThemeProvider };
