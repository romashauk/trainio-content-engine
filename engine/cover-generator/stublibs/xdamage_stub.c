/* No-op stub: in headless mode (no X server) these are never invoked,
   but the dynamic linker must resolve the symbols. */
int  XDamageQueryExtension(void* a, void* b, void* c) { return 0; }
unsigned long XDamageCreate(void* a, unsigned long b, int c) { return 0; }
void XDamageDestroy(void* a, unsigned long b) {}
void XDamageSubtract(void* a, unsigned long b, unsigned long c, unsigned long d) {}
