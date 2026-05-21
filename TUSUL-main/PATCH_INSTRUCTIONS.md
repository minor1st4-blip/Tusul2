# smart-health-pages.tsx өөрчлөх зааварчилгаа

## 1. Эхний мөрүүдэд import нэмнэ

Файлын эхэнд байгаа import-уудын ДООР дараахийг нэмнэ:

```tsx
import { useAIDiagnosis, AIDiagnosisResult } from "./smart-health-gemini";
```

---

## 2. SymptomCheckerPage функцэд state нэмнэ

`export function SymptomCheckerPage()` доторх:
```tsx
const [severity, setSeverity] = useState(6);
const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([...]);
```
-ын ДООР дараахийг нэмнэ:

```tsx
const { loading, result, error, analyze } = useAIDiagnosis();
const [description, setDescription] = useState("");
const [selectedDuration, setSelectedDuration] = useState("");
```

---

## 3. textarea-д value болон onChange нэмнэ

Одоогийн:
```tsx
<textarea
  className="min-h-[140px] w-full ..."
  placeholder={tx(...)}
/>
```

Өөрчлөгдөх:
```tsx
<textarea
  className="min-h-[140px] w-full ..."
  placeholder={tx(...)}
  value={description}
  onChange={(e) => setDescription(e.target.value)}
/>
```

---

## 4. Duration товчнуудад onClick нэмнэ

Одоогийн:
```tsx
<button key={item} className="...">
  {item}
</button>
```

Өөрчлөгдөх:
```tsx
<button
  key={item}
  onClick={() => setSelectedDuration(item)}
  className={`... ${selectedDuration === item ? "border-primary text-primary" : ""}`}
>
  {item}
</button>
```

---

## 5. "AI-аар шинжлэх" товчийг өөрчлөнө

Одоогийн:
```tsx
<Button variant="hero" size="lg" className="w-full justify-center text-base">
  <Sparkles className="mr-1 h-4 w-4" />
  {tx(language, "AI-аар шинжлэх", "Analyze with AI")}
</Button>
```

Өөрчлөгдөх:
```tsx
<Button
  variant="hero"
  size="lg"
  className="w-full justify-center text-base"
  disabled={loading || !description}
  onClick={() =>
    analyze({
      description,
      symptoms: selectedSymptoms,
      severity,
      duration: selectedDuration,
    })
  }
>
  <Sparkles className="mr-1 h-4 w-4" />
  {loading
    ? tx(language, "Шинжилж байна...", "Analyzing...")
    : tx(language, "AI-аар шинжлэх", "Analyze with AI")}
</Button>
```

---

## 6. Үр дүнг харуулах хэсэг нэмнэ

`</GlassCard>` (эхний том card-н) ДАРАА дараахийг нэмнэ:

```tsx
{error && (
  <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
    {error}
  </div>
)}

{result && (
  <AIDiagnosisResult result={result} language={language} />
)}
```
