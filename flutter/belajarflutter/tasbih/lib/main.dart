import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

void main() {
  runApp(const TasbihApp());
}

class TasbihApp extends StatelessWidget {
  const TasbihApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Tasbih Digital',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        fontFamily: 'Segoe UI',
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF00695C),
          brightness: Brightness.dark,
        ),
      ),
      home: const TasbihPage(),
    );
  }
}

class TasbihPage extends StatefulWidget {
  const TasbihPage({super.key});

  @override
  State<TasbihPage> createState() => _TasbihPageState();
}

class _TasbihPageState extends State<TasbihPage> with TickerProviderStateMixin {
  int _count = 0;
  int _totalCount = 0;
  int _targetIndex = 0;
  final List<int> _targets = [33, 99, 100, 1000];
  final List<String> _dzikir = [
    'سُبْحَانَ اللّٰهِ',
    'اَلْحَمْدُ لِلّٰهِ',
    'اَللّٰهُ أَكْبَرُ',
    'لَا إِلٰهَ إِلَّا اللّٰهُ',
  ];
  final List<String> _dzikirLatin = [
    'Subhanallah',
    'Alhamdulillah',
    'Allahu Akbar',
    'La ilaha illallah',
  ];
  int _dzikirIndex = 0;

  late AnimationController _scaleController;
  late AnimationController _pulseController;
  late Animation<double> _scaleAnimation;
  late Animation<double> _pulseAnimation;

  @override
  void initState() {
    super.initState();
    _scaleController = AnimationController(
      duration: const Duration(milliseconds: 100),
      vsync: this,
    );
    _scaleAnimation = Tween<double>(begin: 1.0, end: 0.95).animate(
      CurvedAnimation(parent: _scaleController, curve: Curves.easeInOut),
    );

    _pulseController = AnimationController(
      duration: const Duration(milliseconds: 300),
      vsync: this,
    );
    _pulseAnimation = Tween<double>(
      begin: 1.0,
      end: 1.2,
    ).animate(CurvedAnimation(parent: _pulseController, curve: Curves.easeOut));
  }

  @override
  void dispose() {
    _scaleController.dispose();
    _pulseController.dispose();
    super.dispose();
  }

  int get _target => _targets[_targetIndex];

  void _increment() {
    HapticFeedback.lightImpact();
    _scaleController.forward().then((_) => _scaleController.reverse());
    _pulseController.forward().then((_) => _pulseController.reverse());

    setState(() {
      _count++;
      _totalCount++;
      if (_count >= _target) {
        HapticFeedback.heavyImpact();
        _showCompletionDialog();
      }
    });
  }

  void _reset() {
    HapticFeedback.mediumImpact();
    setState(() {
      _count = 0;
    });
  }

  void _resetAll() {
    HapticFeedback.mediumImpact();
    setState(() {
      _count = 0;
      _totalCount = 0;
    });
  }

  void _changeTarget() {
    setState(() {
      _targetIndex = (_targetIndex + 1) % _targets.length;
    });
  }

  void _changeDzikir() {
    setState(() {
      _dzikirIndex = (_dzikirIndex + 1) % _dzikir.length;
    });
  }

  void _showCompletionDialog() {
    final size = MediaQuery.of(context).size;
    final isSmall = size.width < 360;

    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: const Color(0xFF1E3A34),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
        title: Text(
          '🎉 Alhamdulillah!',
          textAlign: TextAlign.center,
          style: TextStyle(color: Colors.white, fontSize: isSmall ? 18 : 22),
        ),
        content: Text(
          'Kamu sudah menyelesaikan $_target dzikir.\nLanjutkan?',
          textAlign: TextAlign.center,
          style: TextStyle(color: Colors.white70, fontSize: isSmall ? 13 : 15),
        ),
        actions: [
          TextButton(
            onPressed: () {
              Navigator.pop(context);
              _reset();
            },
            child: const Text('Reset & Lanjut'),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [Color(0xFF004D40), Color(0xFF00251A)],
          ),
        ),
        child: GestureDetector(
          onTap: _increment,
          behavior: HitTestBehavior.opaque,
          child: SafeArea(
            child: LayoutBuilder(
              builder: (context, constraints) {
                final isLandscape =
                    constraints.maxWidth > constraints.maxHeight;

                if (isLandscape) {
                  return _buildLandscapeLayout(constraints);
                }
                return _buildPortraitLayout(constraints);
              },
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildPortraitLayout(BoxConstraints constraints) {
    final progress = _count / _target;

    return Column(
      children: [
        _buildHeader(constraints),
        _buildDzikirCard(constraints),
        _buildCounterArea(progress, constraints),
        _buildBottomControls(constraints),
        Padding(
          padding: EdgeInsets.only(bottom: constraints.maxHeight * 0.02),
          child: Text(
            'Tap di mana saja untuk menghitung',
            style: TextStyle(
              fontSize: _responsiveFontSize(constraints, 12),
              color: Colors.white30,
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildLandscapeLayout(BoxConstraints constraints) {
    final progress = _count / _target;

    return Row(
      children: [
        // Left side - Dzikir & Controls
        Expanded(
          flex: 1,
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              _buildHeader(constraints, isLandscape: true),
              const Spacer(),
              _buildDzikirCard(constraints, isLandscape: true),
              const Spacer(),
              _buildBottomControls(constraints, isLandscape: true),
              const SizedBox(height: 10),
            ],
          ),
        ),
        // Right side - Counter
        Expanded(
          flex: 1,
          child: Center(
            child: _buildCounterWidget(
              progress,
              constraints,
              isLandscape: true,
            ),
          ),
        ),
      ],
    );
  }

  double _responsiveFontSize(BoxConstraints constraints, double baseSize) {
    final shortestSide = constraints.maxWidth < constraints.maxHeight
        ? constraints.maxWidth
        : constraints.maxHeight;
    final scale = shortestSide / 400;
    return (baseSize * scale).clamp(baseSize * 0.7, baseSize * 1.5);
  }

  double _responsiveSize(BoxConstraints constraints, double baseSize) {
    final shortestSide = constraints.maxWidth < constraints.maxHeight
        ? constraints.maxWidth
        : constraints.maxHeight;
    final scale = shortestSide / 400;
    return (baseSize * scale).clamp(baseSize * 0.6, baseSize * 1.8);
  }

  Widget _buildHeader(BoxConstraints constraints, {bool isLandscape = false}) {
    final padding = isLandscape ? 10.0 : constraints.maxWidth * 0.05;
    final titleSize = _responsiveFontSize(constraints, isLandscape ? 16 : 20);
    final subtitleSize = _responsiveFontSize(constraints, 12);

    return Padding(
      padding: EdgeInsets.all(padding),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          IconButton(
            onPressed: _resetAll,
            icon: const Icon(Icons.refresh, color: Colors.white54),
            tooltip: 'Reset Semua',
            iconSize: _responsiveSize(constraints, 24),
          ),
          Column(
            children: [
              Text(
                '📿 Tasbih Digital',
                style: TextStyle(
                  fontSize: titleSize,
                  fontWeight: FontWeight.w500,
                  color: Colors.white,
                ),
              ),
              Text(
                'Total: $_totalCount',
                style: TextStyle(fontSize: subtitleSize, color: Colors.white38),
              ),
            ],
          ),
          IconButton(
            onPressed: () => _showSettingsSheet(context),
            icon: const Icon(Icons.settings, color: Colors.white54),
            iconSize: _responsiveSize(constraints, 24),
          ),
        ],
      ),
    );
  }

  Widget _buildDzikirCard(
    BoxConstraints constraints, {
    bool isLandscape = false,
  }) {
    final arabicSize = _responsiveFontSize(constraints, isLandscape ? 24 : 32);
    final latinSize = _responsiveFontSize(constraints, isLandscape ? 14 : 16);
    final hintSize = _responsiveFontSize(constraints, 10);
    final horizontalMargin = isLandscape ? 10.0 : constraints.maxWidth * 0.05;

    return GestureDetector(
      onTap: _changeDzikir,
      child: Container(
        padding: EdgeInsets.symmetric(
          horizontal: _responsiveSize(constraints, 24),
          vertical: _responsiveSize(constraints, isLandscape ? 12 : 16),
        ),
        margin: EdgeInsets.symmetric(horizontal: horizontalMargin),
        decoration: BoxDecoration(
          color: Colors.white.withValues(alpha: 0.1),
          borderRadius: BorderRadius.circular(16),
        ),
        child: Column(
          children: [
            Text(
              _dzikir[_dzikirIndex],
              style: TextStyle(
                fontSize: arabicSize,
                color: Colors.white,
                fontFamily: 'Arial',
              ),
              textAlign: TextAlign.center,
            ),
            SizedBox(height: _responsiveSize(constraints, 8)),
            Text(
              _dzikirLatin[_dzikirIndex],
              style: TextStyle(
                fontSize: latinSize,
                color: Colors.white60,
                fontStyle: FontStyle.italic,
              ),
            ),
            SizedBox(height: _responsiveSize(constraints, 4)),
            Text(
              'Tap untuk ganti dzikir',
              style: TextStyle(fontSize: hintSize, color: Colors.white30),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildCounterArea(double progress, BoxConstraints constraints) {
    return Expanded(
      child: Center(child: _buildCounterWidget(progress, constraints)),
    );
  }

  Widget _buildCounterWidget(
    double progress,
    BoxConstraints constraints, {
    bool isLandscape = false,
  }) {
    final shortestSide = constraints.maxWidth < constraints.maxHeight
        ? constraints.maxWidth
        : constraints.maxHeight;

    final ringSize = isLandscape
        ? (shortestSide * 0.7).clamp(150.0, 280.0)
        : (shortestSide * 0.65).clamp(180.0, 300.0);
    final circleSize = ringSize * 0.85;
    final countSize = _responsiveFontSize(constraints, isLandscape ? 56 : 72);
    final targetSize = _responsiveFontSize(constraints, 16);

    return AnimatedBuilder(
      animation: _scaleAnimation,
      builder: (context, child) {
        return Transform.scale(
          scale: _scaleAnimation.value,
          child: Stack(
            alignment: Alignment.center,
            children: [
              // Progress Ring
              SizedBox(
                width: ringSize,
                height: ringSize,
                child: CircularProgressIndicator(
                  value: progress,
                  strokeWidth: ringSize * 0.03,
                  backgroundColor: Colors.white.withValues(alpha: 0.1),
                  valueColor: AlwaysStoppedAnimation<Color>(
                    progress >= 1 ? Colors.amber : const Color(0xFF4DB6AC),
                  ),
                ),
              ),
              // Counter Circle
              Container(
                width: circleSize,
                height: circleSize,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  gradient: RadialGradient(
                    colors: [
                      const Color(0xFF26A69A).withValues(alpha: 0.3),
                      const Color(0xFF004D40).withValues(alpha: 0.5),
                    ],
                  ),
                  boxShadow: [
                    BoxShadow(
                      color: const Color(0xFF4DB6AC).withValues(alpha: 0.3),
                      blurRadius: 30,
                      spreadRadius: 5,
                    ),
                  ],
                ),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    AnimatedBuilder(
                      animation: _pulseAnimation,
                      builder: (context, child) {
                        return Transform.scale(
                          scale: _pulseAnimation.value,
                          child: Text(
                            '$_count',
                            style: TextStyle(
                              fontSize: countSize,
                              fontWeight: FontWeight.bold,
                              color: Colors.white,
                            ),
                          ),
                        );
                      },
                    ),
                    Text(
                      'dari $_target',
                      style: TextStyle(
                        fontSize: targetSize,
                        color: Colors.white54,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildBottomControls(
    BoxConstraints constraints, {
    bool isLandscape = false,
  }) {
    final padding = isLandscape ? 10.0 : constraints.maxWidth * 0.07;

    return Padding(
      padding: EdgeInsets.all(padding),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceEvenly,
        children: [
          _buildControlButton(
            icon: Icons.replay,
            label: 'Reset',
            onTap: _reset,
            constraints: constraints,
            isLandscape: isLandscape,
          ),
          _buildControlButton(
            icon: Icons.track_changes,
            label: 'Target: $_target',
            onTap: _changeTarget,
            isWide: true,
            constraints: constraints,
            isLandscape: isLandscape,
          ),
        ],
      ),
    );
  }

  Widget _buildControlButton({
    required IconData icon,
    required String label,
    required VoidCallback onTap,
    required BoxConstraints constraints,
    bool isWide = false,
    bool isLandscape = false,
  }) {
    final fontSize = _responsiveFontSize(constraints, isLandscape ? 12 : 14);
    final iconSize = _responsiveSize(constraints, isLandscape ? 18 : 20);
    final horizontalPadding = _responsiveSize(constraints, isWide ? 20 : 16);
    final verticalPadding = _responsiveSize(constraints, isLandscape ? 8 : 12);

    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: EdgeInsets.symmetric(
          horizontal: horizontalPadding,
          vertical: verticalPadding,
        ),
        decoration: BoxDecoration(
          color: Colors.white.withValues(alpha: 0.1),
          borderRadius: BorderRadius.circular(30),
          border: Border.all(color: Colors.white.withValues(alpha: 0.2)),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(icon, color: Colors.white70, size: iconSize),
            SizedBox(width: _responsiveSize(constraints, 8)),
            Text(
              label,
              style: TextStyle(color: Colors.white70, fontSize: fontSize),
            ),
          ],
        ),
      ),
    );
  }

  void _showSettingsSheet(BuildContext context) {
    showModalBottomSheet(
      context: context,
      backgroundColor: const Color(0xFF1E3A34),
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (context) => Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              width: 40,
              height: 4,
              decoration: BoxDecoration(
                color: Colors.white30,
                borderRadius: BorderRadius.circular(2),
              ),
            ),
            const SizedBox(height: 20),
            const Text(
              'Pengaturan',
              style: TextStyle(
                fontSize: 20,
                fontWeight: FontWeight.bold,
                color: Colors.white,
              ),
            ),
            const SizedBox(height: 24),
            ListTile(
              leading: const Icon(Icons.refresh, color: Colors.white70),
              title: const Text(
                'Reset Hitungan',
                style: TextStyle(color: Colors.white),
              ),
              onTap: () {
                Navigator.pop(context);
                _reset();
              },
            ),
            ListTile(
              leading: const Icon(Icons.restart_alt, color: Colors.white70),
              title: const Text(
                'Reset Semua',
                style: TextStyle(color: Colors.white),
              ),
              subtitle: const Text(
                'Termasuk total',
                style: TextStyle(color: Colors.white38),
              ),
              onTap: () {
                Navigator.pop(context);
                _resetAll();
              },
            ),
            const SizedBox(height: 20),
          ],
        ),
      ),
    );
  }
}
