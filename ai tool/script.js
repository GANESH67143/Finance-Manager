// AI-powered expense categorization
class AIExpenseCategorizer {
    constructor() {
        this.categoryKeywords = {
            'Food & Dining': [
                'restaurant', 'cafe', 'coffee', 'lunch', 'dinner', 'breakfast', 'food',
                'pizza', 'burger', 'sushi', 'bar', 'pub', 'bistro', 'deli', 'bakery',
                'mcdonalds', 'kfc', 'subway', 'starbucks', 'dominos', 'taco', 'dining'
            ],
            'Transportation': [
                'uber', 'taxi', 'lyft', 'gas', 'fuel', 'parking', 'metro', 'train',
                'bus', 'flight', 'airline', 'airport', 'car', 'toll', 'subway',
                'transport', 'travel', 'ride', 'driver', 'vehicle'
            ],
            'Shopping': [
                'amazon', 'store', 'mall', 'shop', 'retail', 'clothes', 'clothing',
                'electronics', 'shoes', 'fashion', 'apparel', 'purchase', 'buy',
                'walmart', 'target', 'costco', 'online', 'shopping'
            ],
            'Entertainment': [
                'movie', 'cinema', 'theater', 'netflix', 'spotify', 'game', 'gaming',
                'concert', 'show', 'music', 'entertainment', 'fun', 'leisure',
                'youtube', 'subscription', 'streaming', 'ticket', 'event'
            ],
            'Bills & Utilities': [
                'electric', 'electricity', 'water', 'gas', 'internet', 'phone', 'mobile',
                'insurance', 'rent', 'mortgage', 'utility', 'bill', 'payment',
                'cable', 'wifi', 'heating', 'cooling', 'service'
            ],
            'Healthcare': [
                'doctor', 'hospital', 'pharmacy', 'medical', 'dentist', 'health',
                'medicine', 'prescription', 'clinic', 'checkup', 'surgery',
                'insurance', 'dental', 'vision', 'wellness'
            ],
            'Groceries': [
                'grocery', 'supermarket', 'market', 'fresh', 'produce', 'vegetables',
                'fruits', 'meat', 'dairy', 'bread', 'milk', 'eggs', 'walmart',
                'costco', 'safeway', 'kroger', 'food', 'kitchen'
            ],
            'Education': [
                'school', 'university', 'college', 'course', 'book', 'textbook',
                'tuition', 'education', 'learning', 'training', 'workshop',
                'certification', 'study', 'academic'
            ]
        };
        
        this.amountPatterns = {
            'Bills & Utilities': { min: 50, max: 500, recurring: true },
            'Groceries': { min: 20, max: 200, recurring: true },
            'Transportation': { min: 5, max: 100, recurring: false },
            'Food & Dining': { min: 10, max: 80, recurring: false }
        };
    }
    
    categorize(description, amount = 0) {
        const lowerDescription = description.toLowerCase();
        let scores = {};
        
        // Keyword matching with weighted scores
        for (const [category, keywords] of Object.entries(this.categoryKeywords)) {
            scores[category] = 0;
            
            keywords.forEach(keyword => {
                if (lowerDescription.includes(keyword)) {
                    // Exact match gets higher score
                    if (lowerDescription === keyword || lowerDescription.includes(` ${keyword} `)) {
                        scores[category] += 3;
                    } else {
                        scores[category] += 1;
                    }
                }
            });
            
            // Amount-based scoring
            if (this.amountPatterns[category] && amount > 0) {
                const pattern = this.amountPatterns[category];
                if (amount >= pattern.min && amount <= pattern.max) {
                    scores[category] += 1;
                }
            }
        }
        
        // Find category with highest score
        let bestCategory = 'Other';
        let maxScore = 0;
        
        for (const [category, score] of Object.entries(scores)) {
            if (score > maxScore) {
                maxScore = score;
                bestCategory = category;
            }
        }
        
        return maxScore > 0 ? bestCategory : 'Other';
    }
    
    getConfidence(description, amount = 0) {
        const category = this.categorize(description, amount);
        const lowerDescription = description.toLowerCase();
        
        if (category === 'Other') return 0.1;
        
        let confidence = 0.5;
        const keywords = this.categoryKeywords[category] || [];
        
        // Check for exact matches
        const exactMatches = keywords.filter(keyword => 
            lowerDescription.includes(keyword)
        ).length;
        
        confidence += (exactMatches * 0.1);
        
        // Amount consistency bonus
        if (this.amountPatterns[category] && amount > 0) {
            const pattern = this.amountPatterns[category];
            if (amount >= pattern.min && amount <= pattern.max) {
                confidence += 0.2;
            }
        }
        
        return Math.min(confidence, 0.95);
    }
    
    suggestBudget(expenses, category) {
        const categoryExpenses = expenses.filter(exp => exp.category === category);
        if (categoryExpenses.length === 0) return 0;
        
        const total = categoryExpenses.reduce((sum, exp) => sum + exp.amount, 0);
        const average = total / categoryExpenses.length;
        
        // Suggest 20% buffer above average
        return Math.round(average * 1.2);
    }
}

// Export for use in other files
window.AIExpenseCategorizer = AIExpenseCategorizer;