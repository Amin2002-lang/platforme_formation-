import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendInscriptionEmailParams {
    userEmail: string;
    userName: string;
    formationTitle: string;
    formationOrganizer: string;
    formationPrice: number;
    formationDuration: string;
    inscriptionDate: string;
}

export async function sendInscriptionConfirmationEmail({
    userEmail,
    userName,
    formationTitle,
    formationOrganizer,
    formationPrice,
    formationDuration,
    inscriptionDate
}: SendInscriptionEmailParams) {
    try {
        const { data, error } = await resend.emails.send({
            from: 'Plateforme Formation Burkina <onboarding@resend.dev>', // Vous changerez ça après
            to: [userEmail],
            subject: `✅ Inscription Confirmée - ${formationTitle}`,
            html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border: 2px solid #1a2b4b;">
                    
                    <!-- Header -->
                    <tr>
                        <td style="background-color: #1a2b4b; padding: 30px; text-align: center;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 900; text-transform: uppercase; letter-spacing: 2px;">
                                PFB <span style="color: #f59e0b;">FORMATION</span>
                            </h1>
                            <p style="margin: 10px 0 0 0; color: #9ca3af; font-size: 10px; text-transform: uppercase; letter-spacing: 3px;">
                                Plateforme Formation Burkina
                            </p>
                        </td>
                    </tr>

                    <!-- Success Badge -->
                    <tr>
                        <td style="padding: 40px 40px 20px 40px; text-align: center;">
                            <div style="display: inline-block; background-color: #10b981; color: white; padding: 12px 24px; border-radius: 0; font-size: 11px; font-weight: 900; text-transform: uppercase; letter-spacing: 2px;">
                                ✓ INSCRIPTION VALIDÉE
                            </div>
                        </td>
                    </tr>

                    <!-- Content -->
                    <tr>
                        <td style="padding: 20px 40px;">
                            <p style="margin: 0 0 20px 0; color: #1a2b4b; font-size: 14px; font-weight: bold;">
                                Bonjour <span style="text-transform: uppercase;">${userName}</span>,
                            </p>
                            <p style="margin: 0 0 30px 0; color: #6b7280; font-size: 13px; line-height: 1.6;">
                                Nous avons le plaisir de confirmer votre inscription à la formation suivante. Votre paiement a été validé avec succès.
                            </p>

                            <!-- Formation Details Box -->
                            <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9fafb; border-left: 4px solid #f59e0b; margin-bottom: 30px;">
                                <tr>
                                    <td style="padding: 20px;">
                                        <h2 style="margin: 0 0 15px 0; color: #1a2b4b; font-size: 16px; font-weight: 900; text-transform: uppercase; letter-spacing: 1px;">
                                            ${formationTitle}
                                        </h2>
                                        <table width="100%" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td style="padding: 8px 0; color: #6b7280; font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">
                                                    Organisme :
                                                </td>
                                                <td style="padding: 8px 0; color: #1a2b4b; font-size: 12px; font-weight: bold; text-align: right;">
                                                    ${formationOrganizer}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 8px 0; color: #6b7280; font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">
                                                    Durée :
                                                </td>
                                                <td style="padding: 8px 0; color: #1a2b4b; font-size: 12px; font-weight: bold; text-align: right;">
                                                    ${formationDuration}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 8px 0; color: #6b7280; font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">
                                                    Montant Payé :
                                                </td>
                                                <td style="padding: 8px 0; color: #10b981; font-size: 14px; font-weight: 900; text-align: right;">
                                                    ${formationPrice.toLocaleString()} FCFA
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 8px 0; color: #6b7280; font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">
                                                    Date d'inscription :
                                                </td>
                                                <td style="padding: 8px 0; color: #1a2b4b; font-size: 12px; font-weight: bold; text-align: right;">
                                                    ${inscriptionDate}
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <!-- Next Steps -->
                            <h3 style="margin: 30px 0 15px 0; color: #1a2b4b; font-size: 13px; font-weight: 900; text-transform: uppercase; letter-spacing: 1px;">
                                Prochaines Étapes
                            </h3>
                            <ul style="margin: 0 0 30px 0; padding-left: 20px; color: #6b7280; font-size: 13px; line-height: 1.8;">
                                <li>L'organisme de formation vous contactera sous 48h pour confirmer la date de début</li>
                                <li>Vous recevrez les détails pratiques (lieu, horaires, matériel requis)</li>
                                <li>Conservez cet email comme preuve de paiement</li>
                            </ul>

                            <!-- CTA Button -->
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td align="center" style="padding: 20px 0;">
                                        <a href="http://localhost:3000/profile" style="display: inline-block; background-color: #1a2b4b; color: #ffffff; padding: 16px 40px; text-decoration: none; font-size: 11px; font-weight: 900; text-transform: uppercase; letter-spacing: 2px;">
                                            VOIR MON PROFIL
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #f9fafb; padding: 30px 40px; border-top: 1px solid #e5e7eb;">
                            <p style="margin: 0 0 10px 0; color: #6b7280; font-size: 11px; text-align: center; text-transform: uppercase; letter-spacing: 1px;">
                                Besoin d'aide ?
                            </p>
                            <p style="margin: 0; color: #9ca3af; font-size: 10px; text-align: center;">
                                Contactez-nous : <a href="mailto:contact@pfb.bf" style="color: #f59e0b; text-decoration: none;">contact@pfb.bf</a>
                            </p>
                            <p style="margin: 20px 0 0 0; color: #d1d5db; font-size: 9px; text-align: center; text-transform: uppercase; letter-spacing: 2px;">
                                © 2026 Plateforme Formation Burkina - Tous droits réservés
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>
            `
        });

        if (error) {
            console.error('Erreur envoi email:', error);
            return { success: false, error };
        }

        return { success: true, data };
    } catch (error) {
        console.error('Erreur système email:', error);
        return { success: false, error };
    }
}
