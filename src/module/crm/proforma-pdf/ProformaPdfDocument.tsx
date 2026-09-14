import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Svg,
  Path,
  Circle,
  Line,
} from "@react-pdf/renderer";
import type { ProformaResponse } from "@/interface/response.interface";

interface ProformaPdfDocumentProps {
  proforma: ProformaResponse;
}

const styles = StyleSheet.create({
  page: {
    position: "relative",
    paddingTop: 35,
    paddingBottom: 75,
    paddingHorizontal: 40,
    fontFamily: "Helvetica",
    fontSize: 9,
    color: "#1e293b",
    backgroundColor: "#ffffff",
  },

  // Header Section
  topHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 5,
    marginBottom: 20,
    zIndex: 10,
  },
  logoBox: {
    flexDirection: "row",
    alignItems: "center",
    width: "45%",
    paddingLeft: 5,
  },
  logoIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  logoTextGroup: {
    justifyContent: "center",
  },
  logoTitle: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#ffffff",
    letterSpacing: 0.5,
  },
  logoSub: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: "#e0f2fe",
    letterSpacing: 0.5,
  },

  headerTitleBox: {
    width: "50%",
    alignItems: "flex-end",
    paddingRight: 5,
  },
  mainTitle: {
    fontSize: 30,
    fontFamily: "Helvetica-Bold",
    color: "#0b3654",
    letterSpacing: 1.5,
  },

  // Metadata Row with Arrows and Pill Badge
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
    marginTop: 5,
  },
  arrowsBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    width: "40%",
  },
  arrowItem: {
    fontSize: 10,
    color: "#94a3b8",
  },

  pillBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#90e0ef",
    borderRadius: 14,
    paddingVertical: 5,
    paddingHorizontal: 16,
    gap: 15,
  },
  pillText: {
    fontSize: 8.5,
    color: "#03045e",
  },
  pillBold: {
    fontFamily: "Helvetica-Bold",
    color: "#03045e",
  },

  // Client Info Section (Invoice To)
  clientRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 25,
    paddingHorizontal: 5,
  },
  clientLeft: {
    width: "55%",
  },
  invoiceToLabel: {
    fontSize: 8,
    color: "#64748b",
    marginBottom: 4,
  },
  clientName: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#0f172a",
    marginBottom: 3,
  },
  clientDetail: {
    fontSize: 8.5,
    color: "#475569",
    marginTop: 1.5,
  },

  clientRightHatch: {
    width: "35%",
    alignItems: "flex-end",
    paddingTop: 5,
  },

  // Table
  table: {
    marginBottom: 25,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#0b3654",
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignItems: "center",
    marginBottom: 6,
  },
  thQty: {
    width: "12%",
    color: "#ffffff",
    fontFamily: "Helvetica-Bold",
    fontSize: 8.5,
    textAlign: "center",
  },
  thDesc: {
    width: "53%",
    color: "#ffffff",
    fontFamily: "Helvetica-Bold",
    fontSize: 8.5,
  },
  thPrice: {
    width: "17.5%",
    color: "#ffffff",
    fontFamily: "Helvetica-Bold",
    fontSize: 8.5,
    textAlign: "right",
  },
  thTotal: {
    width: "17.5%",
    color: "#ffffff",
    fontFamily: "Helvetica-Bold",
    fontSize: 8.5,
    textAlign: "right",
  },

  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: "center",
  },
  tdQty: {
    width: "12%",
    fontSize: 9,
    color: "#334155",
    textAlign: "center",
  },
  tdDesc: {
    width: "53%",
    fontSize: 9,
    color: "#0f172a",
  },
  tdPrice: {
    width: "17.5%",
    fontSize: 9,
    color: "#334155",
    textAlign: "right",
  },
  tdTotal: {
    width: "17.5%",
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: "#0f172a",
    textAlign: "right",
  },

  tableBottomDivider: {
    borderBottomWidth: 1,
    borderBottomColor: "#94a3b8",
    marginTop: 5,
    marginBottom: 20,
  },

  // Bottom Section: Terms & Totals
  bottomSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  termsBox: {
    width: "52%",
    paddingRight: 15,
  },
  termsTitle: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: "#1e293b",
    marginBottom: 4,
  },
  termsText: {
    fontSize: 8,
    color: "#64748b",
    lineHeight: 1.4,
    marginBottom: 35,
  },

  // Signature Block
  signatureBlock: {
    width: "55%",
  },
  signatureLine: {
    borderTopWidth: 1,
    borderTopColor: "#94a3b8",
    marginBottom: 5,
  },
  signatureName: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: "#0f172a",
  },
  signatureTitle: {
    fontSize: 7.5,
    color: "#64748b",
  },

  // Totals Breakdown
  totalsBox: {
    width: "42%",
    paddingTop: 2,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  totalLabel: {
    fontSize: 8.5,
    color: "#475569",
  },
  totalVal: {
    fontSize: 8.5,
    color: "#0f172a",
    fontFamily: "Helvetica-Bold",
  },
  grandTotalRow: {
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: "#cbd5e1",
    marginTop: 4,
  },
  grandTotalLabel: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: "#0b3654",
  },
  grandTotalVal: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#0b3654",
  },

  // Footer Right Contact Info
  footerContactBox: {
    position: "absolute",
    bottom: 18,
    right: 35,
    alignItems: "flex-end",
    zIndex: 20,
  },
  footerContactText: {
    fontSize: 7.5,
    color: "#ffffff",
    marginBottom: 1.5,
  },
});

export default function ProformaPdfDocument({
  proforma,
}: ProformaPdfDocumentProps) {
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    try {
      return new Date(dateStr).toLocaleDateString("es-PE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const total = proforma.total || 0;
  const subtotal = proforma.subtotal ?? (total ? total / 1.18 : 0);
  const igv = proforma.igv ?? total - subtotal;

  return (
    <Document title={`Proforma_${proforma.code || "Cotizacion"}`}>
      <Page size="A4" style={styles.page}>
        {/* BACKGROUND TOP WAVES */}
        <Svg
          height="100"
          width="595"
          style={{ position: "absolute", top: 0, left: 0, right: 0 }}
        >
          {/* Dark Navy Top Wave */}
          <Path d="M 0 0 L 260 0 C 230 65, 170 95, 0 95 Z" fill="#0b3654" />
          {/* Light Cyan Ribbon Accent */}
          <Path
            d="M 160 0 C 240 50, 310 55, 380 0 Z"
            fill="#90e0ef"
            opacity={0.9}
          />
        </Svg>

        {/* LEFT MARGIN CYAN SEMICIRCLE ACCENT */}
        <Svg
          height="70"
          width="35"
          style={{ position: "absolute", top: 210, left: 0 }}
        >
          <Path d="M 0 0 C 35 0, 35 70, 0 70 Z" fill="#90e0ef" opacity={0.65} />
        </Svg>

        {/* RIGHT MARGIN CYAN SEMICIRCLE ACCENT */}
        <Svg
          height="70"
          width="35"
          style={{ position: "absolute", top: 540, right: 0 }}
        >
          <Path d="M 35 0 C 0 0, 0 70, 35 70 Z" fill="#90e0ef" opacity={0.65} />
        </Svg>

        {/* BACKGROUND BOTTOM FOOTER WAVES */}
        <Svg
          height="95"
          width="595"
          style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}
        >
          {/* Light Cyan Ribbon Bottom */}
          <Path
            d="M 0 95 C 220 50, 310 45, 430 95 Z"
            fill="#90e0ef"
            opacity={0.9}
          />
          {/* Dark Navy Bottom Wave */}
          <Path
            d="M 230 95 C 330 35, 430 35, 595 55 L 595 95 Z"
            fill="#0b3654"
          />
        </Svg>

        {/* TOP HEADER ROW */}
        <View style={styles.topHeaderRow}>
          <View style={styles.logoBox}>
            <View style={styles.logoIconCircle}>
              <Svg height="16" width="16">
                <Circle
                  cx="8"
                  cy="8"
                  r="6"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  fill="none"
                />
                <Line
                  x1="8"
                  y1="2"
                  x2="8"
                  y2="14"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <Line
                  x1="2"
                  y1="8"
                  x2="14"
                  y2="8"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              </Svg>
            </View>
            <View style={styles.logoTextGroup}>
              <Text style={styles.logoTitle}>ROSADITA</Text>
              <Text style={styles.logoSub}>DASHBOARD CRM</Text>
            </View>
          </View>

          <View style={styles.headerTitleBox}>
            <Text style={styles.mainTitle}>PROFORMA</Text>
          </View>
        </View>

        {/* METADATA ROW WITH ARROWS & PILL BADGE */}
        <View style={styles.metaRow}>
          <View style={styles.arrowsBox}>
            <Text style={styles.arrowItem}>▷</Text>
            <Text style={styles.arrowItem}>▷</Text>
            <Text style={styles.arrowItem}>▷</Text>
            <Text style={styles.arrowItem}>▷</Text>
            <Text style={styles.arrowItem}>▷</Text>
            <Text style={styles.arrowItem}>▷</Text>
            <Text style={styles.arrowItem}>▷</Text>
            <Text style={styles.arrowItem}>▷</Text>
            <Text style={styles.arrowItem}>▷</Text>
          </View>

          <View style={styles.pillBadge}>
            <Text style={styles.pillText}>
              Proforma:{" "}
              <Text style={styles.pillBold}>
                {proforma.code || "PROF-2026-001"}
              </Text>
            </Text>
            <Text style={styles.pillText}>
              Fecha:{" "}
              <Text style={styles.pillBold}>
                {formatDate(proforma.issueDate)}
              </Text>
            </Text>
          </View>
        </View>

        {/* CLIENT INFO SECTION (INVOICE TO) */}
        <View style={styles.clientRow}>
          <View style={styles.clientLeft}>
            <Text style={styles.invoiceToLabel}>Proforma a:</Text>
            <Text style={styles.clientName}>
              {proforma.enterprise?.name || "Cliente General"}
            </Text>
            {proforma.enterprise?.address && (
              <Text style={styles.clientDetail}>
                {proforma.enterprise.address}
              </Text>
            )}
            {proforma.enterprise?.phone && (
              <Text style={styles.clientDetail}>
                Telf: {proforma.enterprise.phone}
              </Text>
            )}
          </View>

          {/* Right Hatch Graphic */}
          <View style={styles.clientRightHatch}>
            <Svg height="30" width="80">
              <Line
                x1="10"
                y1="30"
                x2="30"
                y2="0"
                stroke="#90e0ef"
                strokeWidth="2"
              />
              <Line
                x1="20"
                y1="30"
                x2="40"
                y2="0"
                stroke="#90e0ef"
                strokeWidth="2"
              />
              <Line
                x1="30"
                y1="30"
                x2="50"
                y2="0"
                stroke="#90e0ef"
                strokeWidth="2"
              />
              <Line
                x1="40"
                y1="30"
                x2="60"
                y2="0"
                stroke="#90e0ef"
                strokeWidth="2"
              />
              <Line
                x1="50"
                y1="30"
                x2="70"
                y2="0"
                stroke="#90e0ef"
                strokeWidth="2"
              />
              <Line
                x1="60"
                y1="30"
                x2="80"
                y2="0"
                stroke="#90e0ef"
                strokeWidth="2"
              />
            </Svg>
          </View>
        </View>

        {/* TABLE OF ITEMS */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.thQty}>Cant.</Text>
            <Text style={styles.thDesc}>
              Descripción del Producto / Servicio
            </Text>
            <Text style={styles.thPrice}>Precio (S/)</Text>
            <Text style={styles.thTotal}>Total (S/)</Text>
          </View>

          {proforma.items && proforma.items.length > 0 ? (
            proforma.items.map((item, idx) => (
              <View style={styles.tableRow} key={idx}>
                <Text style={styles.tdQty}>{item.quantity}</Text>
                <Text style={styles.tdDesc}>{item.description}</Text>
                <Text style={styles.tdPrice}>
                  {Number(item.unitPrice || 0).toFixed(2)}
                </Text>
                <Text style={styles.tdTotal}>
                  {Number(item.total || 0).toFixed(2)}
                </Text>
              </View>
            ))
          ) : (
            <View style={styles.tableRow}>
              <Text style={styles.tdQty}>-</Text>
              <Text style={styles.tdDesc}>Sin ítems especificados</Text>
              <Text style={styles.tdPrice}>0.00</Text>
              <Text style={styles.tdTotal}>0.00</Text>
            </View>
          )}
        </View>

        <View style={styles.tableBottomDivider} />

        {/* BOTTOM SECTION: TERMS & TOTALS */}
        <View style={styles.bottomSection}>
          <View style={styles.termsBox}>
            <Text style={styles.termsTitle}>Términos y Condiciones</Text>
            <Text style={styles.termsText}>
              {proforma.notes ||
                "Los precios indicados ya incluyen IGV (18%). Documento informativo comercial sujeto a la fecha de vencimiento estipulada."}
            </Text>

            {/* Signature Block */}
            <View style={styles.signatureBlock}>
              <View style={styles.signatureLine} />
              <Text style={styles.signatureName}>Zhevanka R</Text>
              <Text style={styles.signatureTitle}>Director Comercial</Text>
            </View>
          </View>

          <View style={styles.totalsBox}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Sub Total:</Text>
              <Text style={styles.totalVal}>S/ {subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>IGV (18% Incluido):</Text>
              <Text style={styles.totalVal}>S/ {igv.toFixed(2)}</Text>
            </View>
            <View style={[styles.totalRow, styles.grandTotalRow]}>
              <Text style={styles.grandTotalLabel}>Total:</Text>
              <Text style={styles.grandTotalVal}>S/ {total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* FOOTER RIGHT CONTACT INFO */}
        <View style={styles.footerContactBox}>
          <Text style={styles.footerContactText}>Rosadita Dashboard CRM</Text>
          <Text style={styles.footerContactText}>+51 942 874 720</Text>
          <Text style={styles.footerContactText}>
            www.rosadita-dashboard.com
          </Text>
        </View>
      </Page>
    </Document>
  );
}
