import React, { useState } from 'react';
import Navbar from '@/components/Navbar/Navbar';
import Head from 'next/head';
import {
    FaRegLightbulb,
    FaCopy,
    FaCheck,
    FaClock,
    FaExclamationTriangle,
    FaBug,
    FaDatabase,
    FaCheckCircle,
    FaTimesCircle,
    FaInfoCircle,
    FaBookOpen,
    FaUndoAlt,
    FaChevronDown,
    FaChevronUp
} from 'react-icons/fa';
import useHasMounted from '@/hooks/useHasMounted';

type PageProps = {};

const codeSnippets = {
    cpp: `// Fast C++ I/O Template
#include <iostream>

using namespace std;

int main() {
    // Optimize standard input/output streams
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    
    // Read inputs using cin, write using cout
    // TIP: Use '\\n' instead of endl to avoid slow buffer flushes
    
    return 0;
}`,
    java: `// Fast Java I/O Template
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = null;
        
        // Fast reading helper method or inline reading:
        // st = new StringTokenizer(br.readLine());
        // String s = st.nextToken();
        // int val = Integer.parseInt(st.nextToken());
    }
}`,
    py: `# Fast Python I/O Template
import sys

def main():
    # Read all input from standard input at once
    input_data = sys.stdin.read().split()
    if not input_data:
        return
        
    # Example: Access inputs sequentially
    # n = int(input_data[0])
    # array = [int(x) for x in input_data[1:n+1]]
    
    # Write using fast output
    # sys.stdout.write(str(result) + "\\n")

if __name__ == '__main__':
    main()`
};

const verdicts = [
    {
        code: "AC",
        name: "Accepted",
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/30",
        description: "Your code is completely correct and has passed all system test cases within the time and memory limits.",
        tip: "Try another problem!"
    },
    {
        code: "WA",
        name: "Wrong Answer",
        color: "text-rose-400",
        bg: "bg-rose-500/10",
        border: "border-rose-500/30",
        description: "Your program's output did not match the expected output on one or more test cases.",
        tip: "Check edge cases (e.g. N=0, N=1, extreme limits, empty inputs). Make sure you follow the exact output formatting requested."
    },
    {
        code: "TLE",
        name: "Time Limit Exceeded",
        color: "text-amber-400",
        bg: "bg-amber-500/10",
        border: "border-amber-500/30",
        description: "Your program took longer than the maximum execution time allowed (usually 1.0 or 2.0 seconds).",
        tip: "Look for infinite loops, optimize your algorithm's complexity (e.g. from O(N²) to O(N log N)), or ensure you are using Fast I/O."
    },
    {
        code: "RE",
        name: "Runtime Error",
        color: "text-purple-400",
        bg: "bg-purple-500/10",
        border: "border-purple-500/30",
        description: "Your program crashed during execution.",
        tip: "Common causes include: array index out of bounds, division by zero, null pointer access, or stack overflow due to too deep recursion."
    },
    {
        code: "MLE",
        name: "Memory Limit Exceeded",
        color: "text-orange-400",
        bg: "bg-orange-500/10",
        border: "border-orange-500/30",
        description: "Your program exceeded the allocated memory limit (usually 256MB or 512MB).",
        tip: "Avoid declaring extremely large static arrays. Find space complexity optimizations where possible."
    },
    {
        code: "CE",
        name: "Compilation Error",
        color: "text-sky-400",
        bg: "bg-sky-500/10",
        border: "border-sky-500/30",
        description: "The compiler could not build your code successfully.",
        tip: "Double check syntax, ensure all brackets match, and confirm your local compiler matches the standard version used on the judge."
    }
];

const complexityData = [
    { limit: "N ≤ 10", complexity: "O(N!) or O(3^N)", examples: "Backtracking, finding permutations, traveling salesperson problem." },
    { limit: "N ≤ 20", complexity: "O(2^N)", examples: "Bitmask dynamic programming, generating all subsets, recursion." },
    { limit: "N ≤ 500", complexity: "O(N³)", examples: "Floyd-Warshall all-pairs shortest paths, simple triple nested loops." },
    { limit: "N ≤ 5000", complexity: "O(N²)", examples: "Bubble/Insertion sort, nested loops, simple 2D dynamic programming." },
    { limit: "N ≤ 10⁵", complexity: "O(N log N)", examples: "Sorting (std::sort), binary search, segment tree, map/set." },
    { limit: "N ≤ 10⁶", complexity: "O(N)", examples: "Linear scan, prefix sums, sliding window, two pointers, hashing." },
    { limit: "N ≥ 10⁸", complexity: "O(log N) or O(1)", examples: "Binary search on answer space, mathematical formulas, bit manipulation." }
];

const checklistItems = [
    "Use 64-bit integers (e.g. long long in C++, long in Java) to prevent integer overflows.",
    "Reset global variables and arrays between test cases for multi-case problems.",
    "Ensure array bounds match maximum constraints to prevent index out of bounds.",
    "Check for possible division or modulo by zero exceptions.",
    "Use the fast I/O setup at the beginning of the program.",
    "Verify the output format matches exactly (spacing, casing, newlines).",
    "Test edge cases locally (N = 0, N = 1, duplicates, sorted or reversed inputs)."
];

const TipsPage: React.FC<PageProps> = () => {
    const hasMounted = useHasMounted();
    const [activeLang, setActiveLang] = useState<'cpp' | 'java' | 'py'>('cpp');
    const [copied, setCopied] = useState(false);
    const [expandedVerdict, setExpandedVerdict] = useState<string | null>(null);
    const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

    if (!hasMounted) return null;

    const handleCopy = () => {
        const text = codeSnippets[activeLang];
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const toggleVerdict = (code: string) => {
        setExpandedVerdict(prev => (prev === code ? null : code));
    };

    const toggleCheck = (idx: number) => {
        setCheckedItems(prev => ({ ...prev, [idx]: !prev[idx] }));
    };

    const resetChecklist = () => {
        setCheckedItems({});
    };

    return (
        <>
            <Head>
                <title>Tips & Tricks | NHSCC:OJ</title>
                <meta name="description" content="Competitive Programming templates, tips, complexity rules and glossary." />
            </Head>
            <div className="bg-dark-layer-2 min-h-screen text-white pb-16">
                <Navbar />

                {/* Header Section */}
                <div className="relative overflow-hidden bg-gradient-to-b from-[#181818] to-dark-layer-2 py-16 border-b border-dark-divider-border-2">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-nice-pink/10 blur-[100px] rounded-full pointer-events-none"></div>
                    <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
                        <div className="inline-flex items-center justify-center p-3 bg-dark-layer-1 border border-dark-divider-border-2 rounded-2xl mb-4 shadow-inner">
                            <FaRegLightbulb className="text-3xl text-nice-pink animate-pulse" />
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                            Competitive Programming <span className="text-transparent bg-gradient-to-r from-nice-pink to-dark-periwinkle bg-clip-text font-semibold">Tips & Tricks</span>
                        </h1>
                    </div>
                </div>

                {/* Main Content Layout */}
                <div className="max-w-6xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: I/O Templates, Verdicts, & Complexity */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Section 1: Fast I/O Snippets */}
                        <div className="bg-dark-layer-1 rounded-2xl border border-dark-divider-border-2 p-6 shadow-md">
                            <div className="flex items-center justify-between mb-5">
                                <div className="flex items-center gap-3">
                                    <FaClock className="text-xl text-nice-pink" />
                                    <h2 className="text-xl font-bold">Fast Input/Output</h2>
                                </div>
                            </div>

                            <p className="text-dark-gray-8 text-sm mb-4 leading-relaxed font-medium">
                                Standard console I/O streams are often slow and can cause <strong>Time Limit Exceeded (TLE)</strong>. Always initialize standard operations before processing high-volume inputs.
                            </p>

                            {/* Tabs Switcher */}
                            <div className="flex items-center justify-between bg-dark-layer-2/60 p-1.5 rounded-xl border border-dark-divider-border-2 mb-4">
                                <div className="flex gap-1">
                                    {(['cpp', 'java', 'py'] as const).map(lang => (
                                        <button
                                            key={lang}
                                            onClick={() => {
                                                setActiveLang(lang);
                                                setCopied(false);
                                            }}
                                            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all duration-200 ${activeLang === lang
                                                ? 'bg-gradient-to-r from-nice-pink to-dark-periwinkle text-white shadow'
                                                : 'text-dark-gray-8 hover:text-white'
                                                }`}
                                        >
                                            {lang === 'cpp' ? 'C++' : lang === 'java' ? 'Java' : 'Python'}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    onClick={handleCopy}
                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-dark-layer-1 border border-dark-divider-border-2 rounded-lg text-xs font-medium hover:bg-dark-fill-2 transition-all duration-200"
                                >
                                    {copied ? (
                                        <>
                                            <FaCheck className="text-green-400" />
                                            <span className="text-green-400">Copied!</span>
                                        </>
                                    ) : (
                                        <>
                                            <FaCopy />
                                            <span>Copy code</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Code Display */}
                            <div className="relative">
                                <pre className="bg-dark-layer-2 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-dark-divider-border-2 text-dark-gray-8 leading-relaxed max-h-[300px]">
                                    <code>{codeSnippets[activeLang]}</code>
                                </pre>
                            </div>
                        </div>

                        {/* Section 2: Online Judge Verdicts Glossary */}
                        <div className="bg-dark-layer-1 rounded-2xl border border-dark-divider-border-2 p-6 shadow-md">
                            <div className="flex items-center gap-3 mb-5">
                                <FaBookOpen className="text-xl text-nice-pink" />
                                <h2 className="text-xl font-bold">Judge Verdict Guide</h2>
                            </div>
                            <p className="text-dark-gray-8 text-sm mb-6 leading-relaxed font-medium">
                                The judge executes your code against multiple secret test cases. Click on a verdict code to expand troubleshooting tips.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {verdicts.map(verdict => {
                                    const isExpanded = expandedVerdict === verdict.code;
                                    return (
                                        <div
                                            key={verdict.code}
                                            onClick={() => toggleVerdict(verdict.code)}
                                            className={`p-4 rounded-xl border bg-dark-layer-2/30 cursor-pointer transition-all duration-200 select-none flex flex-col justify-between ${isExpanded
                                                ? 'border-nice-pink shadow-md shadow-nice-pink/5'
                                                : 'border-dark-divider-border-2 hover:border-dark-gray-6'
                                                }`}
                                        >
                                            <div>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2.5">
                                                        <span className={`px-2.5 py-0.5 rounded text-xs font-black tracking-wide ${verdict.bg} ${verdict.color} ${verdict.border} border`}>
                                                            {verdict.code}
                                                        </span>
                                                        <span className="font-bold text-sm text-dark-gray-8">{verdict.name}</span>
                                                    </div>
                                                    {isExpanded ? <FaChevronUp className="text-xs text-dark-gray-6" /> : <FaChevronDown className="text-xs text-dark-gray-6" />}
                                                </div>
                                                <p className="text-xs text-dark-gray-8 mt-2.5 font-medium leading-relaxed">
                                                    {verdict.description}
                                                </p>
                                            </div>

                                            {isExpanded && (
                                                <div className="mt-3.5 pt-3 border-t border-dark-divider-border-2 text-xs">
                                                    <span className="font-bold text-nice-pink block mb-1">Debugging Tip:</span>
                                                    <span className="text-dark-gray-8 font-medium leading-relaxed block">{verdict.tip}</span>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Section 3: Complexity Table */}
                        <div className="bg-dark-layer-1 rounded-2xl border border-dark-divider-border-2 p-6 shadow-md">
                            <div className="flex items-center gap-3 mb-5">
                                <FaDatabase className="text-xl text-nice-pink" />
                                <h2 className="text-xl font-bold">Complexity & Constraints</h2>
                            </div>
                            <p className="text-dark-gray-8 text-sm mb-6 leading-relaxed font-medium">
                                The execution limit is usually 1 second (~10⁸ simple operations). Estimate your algorithms based on the input size <strong>N</strong>:
                            </p>

                            <div className="overflow-x-auto rounded-xl border border-dark-divider-border-2">
                                <table className="w-full border-collapse text-left text-xs">
                                    <thead>
                                        <tr className="bg-dark-layer-2 border-b border-dark-divider-border-2">
                                            <th className="py-3 px-4 font-bold text-dark-gray-8 uppercase tracking-wider">Input Size (N)</th>
                                            <th className="py-3 px-4 font-bold text-dark-gray-8 uppercase tracking-wider">Max Complexity</th>
                                            <th className="py-3 px-4 font-bold text-dark-gray-8 uppercase tracking-wider">Common Algorithms</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-dark-divider-border-2">
                                        {complexityData.map((row, idx) => (
                                            <tr key={idx} className="hover:bg-dark-fill-3 transition-colors duration-150">
                                                <td className="py-3.5 px-4 font-bold text-white">{row.limit}</td>
                                                <td className="py-3.5 px-4 font-semibold text-nice-pink">{row.complexity}</td>
                                                <td className="py-3.5 px-4 text-dark-gray-8 font-medium leading-relaxed">{row.examples}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>

                    {/* Right Column: Sticky Debugging Checklist */}
                    <div className="space-y-8">
                        <div className="bg-dark-layer-1 rounded-2xl border border-dark-divider-border-2 p-6 shadow-md sticky top-6">
                            <div className="flex items-center justify-between mb-5 pb-3 border-b border-dark-divider-border-2">
                                <div className="flex items-center gap-3">
                                    <FaBug className="text-xl text-nice-pink animate-pulse" />
                                    <h2 className="text-xl font-bold font-sans">Debugging Checklist</h2>
                                </div>
                                <button
                                    onClick={resetChecklist}
                                    title="Reset checklist"
                                    className="p-1.5 rounded-lg border border-dark-divider-border-2 hover:bg-dark-fill-2 text-dark-gray-8 hover:text-white transition-colors duration-200 text-xs flex items-center gap-1 font-semibold"
                                >
                                    <FaUndoAlt className="text-xs" /> Reset
                                </button>
                            </div>

                            <div className="space-y-3.5">
                                {checklistItems.map((item, idx) => {
                                    const isChecked = !!checkedItems[idx];
                                    return (
                                        <div
                                            key={idx}
                                            onClick={() => toggleCheck(idx)}
                                            className="flex items-start gap-3 p-2.5 rounded-xl bg-dark-layer-2/30 border border-dark-divider-border-2/40 cursor-pointer select-none hover:bg-dark-layer-2/80 transition-all duration-150"
                                        >
                                            <div className="mt-0.5">
                                                {isChecked ? (
                                                    <FaCheckCircle className="text-emerald-400 text-lg flex-shrink-0" />
                                                ) : (
                                                    <div className="w-[18px] h-[18px] rounded-full border border-dark-gray-6 flex-shrink-0" />
                                                )}
                                            </div>
                                            <span className={`text-xs leading-relaxed font-medium transition-all duration-150 ${isChecked ? 'text-dark-gray-6 line-through' : 'text-dark-gray-8'}`}>
                                                {item}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-6 p-4 bg-dark-layer-2/50 border border-dark-divider-border-2 rounded-xl flex items-start gap-3">
                                <FaInfoCircle className="text-dark-periwinkle text-lg mt-0.5 flex-shrink-0" />
                                <div className="text-xs leading-relaxed">
                                    <strong className="text-white block mb-0.5">Still Stuck?</strong>
                                    <p className="text-dark-gray-8 font-medium">
                                        Try rewriting a simpler brute-force solution to verify your understanding of the logic, or dry-run inputs on paper.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default TipsPage;