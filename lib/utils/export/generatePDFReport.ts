import { jsPDF } from 'jspdf'

export interface PDFData {
  analysis_text: string
  insights: {
    strengths: string[]
    opportunities: string[]
    recommendations: string[]
  }
  metrics: {
    market_potential: number
    readiness_score: number
  }
  created_at: string
}

export function generatePDFReport(data: PDFData): void {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 20
  const maxWidth = pageWidth - 2 * margin
  let yPosition = margin

  // Helper function to add new page if needed
  const checkNewPage = (requiredSpace: number) => {
    if (yPosition + requiredSpace > pageHeight - margin) {
      doc.addPage()
      yPosition = margin
    }
  }

  // Title
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text('Análise do Briefing de Tráfego', margin, yPosition)
  yPosition += 10

  // Date
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  const date = new Date(data.created_at).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
  doc.text(`Gerado em: ${date}`, margin, yPosition)
  yPosition += 15

  // Metrics Section
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('Métricas', margin, yPosition)
  yPosition += 8

  doc.setFontSize(11)
  doc.setFont('helvetica', 'normal')
  
  // Market Potential
  checkNewPage(15)
  doc.text(`Potencial de Mercado: ${data.metrics.market_potential}/100`, margin, yPosition)
  yPosition += 7
  
  // Readiness Score
  checkNewPage(15)
  doc.text(`Prontidão para Tráfego: ${data.metrics.readiness_score}/100`, margin, yPosition)
  yPosition += 12

  // Analysis Text Section
  checkNewPage(20)
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('Análise Completa', margin, yPosition)
  yPosition += 8

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  
  // Split analysis text into lines that fit the page width
  const analysisLines = doc.splitTextToSize(data.analysis_text, maxWidth)
  
  analysisLines.forEach((line: string) => {
    checkNewPage(7)
    doc.text(line, margin, yPosition)
    yPosition += 6
  })

  yPosition += 8

  // Insights Section
  checkNewPage(20)
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('Insights', margin, yPosition)
  yPosition += 8

  // Strengths
  checkNewPage(15)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text('Pontos Fortes', margin, yPosition)
  yPosition += 7

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  data.insights.strengths.forEach((strength) => {
    checkNewPage(7)
    const strengthLines = doc.splitTextToSize(`• ${strength}`, maxWidth - 5)
    strengthLines.forEach((line: string) => {
      doc.text(line, margin + 5, yPosition)
      yPosition += 6
    })
  })

  yPosition += 5

  // Opportunities
  checkNewPage(15)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text('Oportunidades', margin, yPosition)
  yPosition += 7

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  data.insights.opportunities.forEach((opportunity) => {
    checkNewPage(7)
    const opportunityLines = doc.splitTextToSize(`• ${opportunity}`, maxWidth - 5)
    opportunityLines.forEach((line: string) => {
      doc.text(line, margin + 5, yPosition)
      yPosition += 6
    })
  })

  yPosition += 5

  // Recommendations
  checkNewPage(15)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text('Recomendações', margin, yPosition)
  yPosition += 7

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  data.insights.recommendations.forEach((recommendation) => {
    checkNewPage(7)
    const recommendationLines = doc.splitTextToSize(`• ${recommendation}`, maxWidth - 5)
    recommendationLines.forEach((line: string) => {
      doc.text(line, margin + 5, yPosition)
      yPosition += 6
    })
  })

  // Footer on last page
  const pageCount = doc.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'italic')
    doc.text(
      `Página ${i} de ${pageCount}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    )
  }

  // Save the PDF
  const fileName = `analise-briefing-${new Date().toISOString().split('T')[0]}.pdf`
  doc.save(fileName)
}

