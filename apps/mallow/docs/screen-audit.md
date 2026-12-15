# Mallow design review

The mascot set the direction. Cocoa comes from the face, ivory and biscuit from the fur, dusty rose from the cheeks and pale gray from the laptop scene. Fredoka carries titles and Nunito carries labels, notes and figures. Soft secondary colors help identify habits. Icon shapes and text carry the same distinctions without relying on color.

The UI UX Pro Max typography search informed the pairing. Impeccable guided the hierarchy. Animate Expo informed native transitions, press feedback and progress changes. Reduced Motion removes press scaling and progress interpolation. The following notes record the No AI Design Slop review.

| Screen | Review concern | Change |
| --- | --- | --- |
| Welcome | A floating or bouncing illustration would pull attention away from setup. | Keep the laptop and camera fixed. Mallow types, looks up once and returns to work. The setup button is available immediately. |
| Create profile | A looping introduction or reaction to each PIN digit would distract from entry. | Keep the same mascot in a smaller space. Its timing is independent of the form and keyboard. Ask for a nickname and PIN with a confirmation field and recovery warning. |
| Unlock | A busy lock screen could distract from biometric access or expose personal data. | Keep Mallow silent, honor Reduce Motion with the supplied still and omit names. Biometric entry appears only after enrollment. |
| Choose habits | Invented streaks and preselected goals would make the first day misleading. | Offer optional routines with actual units, a live selection count and a blank-day choice. |
| Today | A dashboard of competing statistics would obscure check-ins. | Show one daily total, a date strip and the next check or count controls. Completed habits can be hidden. |
| Habits | An unstructured list makes archived routines easy to confuse with active ones. | Separate active and archived habits, then group by time of day. |
| Edit habit | A long form could show irrelevant settings. | Display target and unit together only for count goals. Request alert permissions only after the user enables reminders. |
| Habit details | A badge for a streak could hide the underlying history. | Show actual scheduled-day streaks, a calendar, a selected-day control and an editable daily note. Distinguish archive from deletion. |
| Insights | Empty graphs can imply failure on days without goals. | Calculate from scheduled goals only. Mark unplanned days separately and link calendar selections to the actual day. |
| Profile | Repeated cards and redundant identity details add noise. | Group controls by purpose, expose current switch state and separate privacy actions. |
| Settings and export | A vague save or reset button would obscure the consequences. | Describe readable exports, confirmation requirements and the effect of PIN changes in the relevant screen. |
