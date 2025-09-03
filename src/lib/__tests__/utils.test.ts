import { formatDate, truncateText } from '../utils'

describe('Utility Functions', () => {
  describe('formatDate', () => {
    it('formats date correctly', () => {
      const testDate = new Date('2024-01-15')
      const formatted = formatDate(testDate)
      
      expect(formatted).toMatch(/January 15, 2024/)
    })

    it('handles string dates', () => {
      const testDate = '2024-01-15'
      const formatted = formatDate(testDate)
      
      expect(formatted).toMatch(/January 15, 2024/)
    })

    it('handles different date formats', () => {
      const testDate = new Date('2024-12-25')
      const formatted = formatDate(testDate)
      
      expect(formatted).toMatch(/December 25, 2024/)
    })
  })

  describe('truncateText', () => {
    it('truncates text longer than max length', () => {
      const longText = 'This is a very long text that should be truncated'
      const truncated = truncateText(longText, 20)
      
      expect(truncated).toBe('This is a very long ...')
      expect(truncated.length).toBeLessThanOrEqual(23)
    })

    it('does not truncate text shorter than max length', () => {
      const shortText = 'Short text'
      const truncated = truncateText(shortText, 20)
      
      expect(truncated).toBe('Short text')
    })

    it('handles empty string', () => {
      const emptyText = ''
      const truncated = truncateText(emptyText, 10)
      
      expect(truncated).toBe('')
    })

    it('handles text exactly at max length', () => {
      const exactText = 'Exactly ten characters long'
      const truncated = truncateText(exactText, 10)
      
      expect(truncated).toBe('Exactly te...')
    })

    it('handles very short max length', () => {
      const text = 'Hello world'
      const truncated = truncateText(text, 5)
      
      expect(truncated).toBe('Hello...')
    })
  })
})
